import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import {
  appendToGoogleSheet,
  getOrCreateSpreadsheet,
  syncAllSubmissionsToSheet,
  getGlobalSpreadsheetId,
  setGlobalSpreadsheetId,
  loadSheetsConfig,
  saveSheetsConfig,
} from "./src/server/googleSheets.js";
import {
  sendSubmissionEmailNotification,
  saveGmailToken,
  loadGmailToken,
  getStoredGmailToken,
  OWNER_EMAIL,
} from "./src/server/gmailService.js";

dotenv.config();

const app = express();
app.use(express.json({ limit: "10mb" }));

const PORT = 3000;

// Initialize Google GenAI client (Server-Side ONLY)
// Telemetry header is set to 'aistudio-build' as required
const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

// In-memory submissions database with pre-seeded samples for B2B and B2C
interface FormSubmission {
  id: string;
  source: "B2B Brand Portal" | "B2C Waiting List";
  timestamp: string;
  nameOrBrand: string;
  email: string;
  representativeOrRole?: string;
  websiteOrCurrency?: string;
  locationOrHeadquarters?: string;
  categoryOrStyleVibe?: string;
  primaryNeedOrReason?: string;
  platformOrFrequency?: string;
  volumeOrExpectedFeatures?: string;
  feedbackAndNotes?: string;
  status: "Pending Review" | "Approved VIP" | "Partner Contacted";
  vipCodeOrAppId: string;
}

const formSubmissions: FormSubmission[] = [
  {
    id: "sub-1",
    source: "B2B Brand Portal",
    timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
    nameOrBrand: "Maison El-Couture",
    email: "contact@maisonelcouture.tn",
    representativeOrRole: "Youssef Ben Slimane (Creative Director)",
    websiteOrCurrency: "https://www.maisonelcouture.tn",
    locationOrHeadquarters: "Tunis, Tunisia",
    categoryOrStyleVibe: "Haute Couture & Silks",
    primaryNeedOrReason: "Virtual Fitting Room & Try-On Widget for Storefront",
    platformOrFrequency: "Shopify Plus",
    volumeOrExpectedFeatures: "2,000 - 10,000 Try-Ons / month",
    feedbackAndNotes: "We wish to integrate 3D draping for our upcoming Carthage Silk collection.",
    status: "Approved VIP",
    vipCodeOrAppId: "ATELIER-B2B-84920",
  },
  {
    id: "sub-2",
    source: "B2C Waiting List",
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
    nameOrBrand: "Yasmine El-Carthage",
    email: "yasmine.carthage@gmail.com",
    websiteOrCurrency: "TND (Tunisian Dinar)",
    locationOrHeadquarters: "Sidi Bou Said, Tunisia",
    categoryOrStyleVibe: "Mediterranean Silk & Drape",
    primaryNeedOrReason: "Personal AI Stylist & Event Fits (Weddings/Galas)",
    platformOrFrequency: "Special Occasions & Galas",
    volumeOrExpectedFeatures: "Instant 3D Virtual Try-On & Draping",
    feedbackAndNotes: "Can't wait to test local atelier designs before ordering for summer galas!",
    status: "Approved VIP",
    vipCodeOrAppId: "CHROMORA-VIP-9182",
  }
];

// In-memory store for global Google Sheets auth token & spreadsheet ID
const initialSheetsConfig = loadSheetsConfig();
let globalAccessToken: string | null = initialSheetsConfig.accessToken;
if (initialSheetsConfig.spreadsheetId) {
  setGlobalSpreadsheetId(initialSheetsConfig.spreadsheetId);
}

// API: Submit questionnaire data and send immediate email notification to owner
app.post("/api/submissions", async (req, res) => {
  try {
    const data = req.body;
    const authHeader = req.headers.authorization;
    
    // Capture access token if provided in request or fallback to stored token
    let accessToken = data.accessToken || (authHeader?.startsWith("Bearer ") ? authHeader.substring(7) : null);
    if (accessToken) {
      globalAccessToken = accessToken;
      saveGmailToken(accessToken);
    } else if (globalAccessToken) {
      accessToken = globalAccessToken;
    }

    const newSubmission: FormSubmission = {
      id: `sub-${Date.now()}`,
      source: data.source || "B2C Waiting List",
      timestamp: new Date().toISOString(),
      nameOrBrand: data.nameOrBrand || data.brandName || data.fullName || "Anonymous",
      email: data.email || data.contactEmail || "no-email@provided.com",
      representativeOrRole: data.representativeName || data.representativeOrRole || "-",
      websiteOrCurrency: data.websiteUrl || data.preferredCurr || data.websiteOrCurrency || "-",
      locationOrHeadquarters: data.headquarters || data.locationOrHeadquarters || "-",
      categoryOrStyleVibe: data.category || data.styleVibe || data.categoryOrStyleVibe || "-",
      primaryNeedOrReason: data.primaryB2BNeed || data.primaryNeed || data.primaryNeedOrReason || "-",
      platformOrFrequency: data.currentPlatform || data.shoppingFrequency || data.platformOrFrequency || "-",
      volumeOrExpectedFeatures: data.expectedVolume || data.expectedFeatures || data.volumeOrExpectedFeatures || "-",
      feedbackAndNotes: data.brandVisionAndNotes || data.feedbackAndWishlist || data.feedbackAndNotes || "-",
      status: "Pending Review",
      vipCodeOrAppId: data.vipCodeOrAppId || `CHROMORA-${Math.floor(10000 + Math.random() * 90000)}`,
    };

    formSubmissions.unshift(newSubmission);

    // Trigger instant email notification to site owner
    let emailResult = null;
    try {
      emailResult = await sendSubmissionEmailNotification(newSubmission, accessToken);
    } catch (mailErr: any) {
      console.error("Email notification dispatch error:", mailErr?.message || mailErr);
    }

    // Optional secondary sync to Google Sheets if configured
    let googleSheetsResult = null;
    if (accessToken) {
      try {
        googleSheetsResult = await appendToGoogleSheet(accessToken, newSubmission, data.spreadsheetId);
      } catch (sheetsErr: any) {
        console.error("Auto-sync to Google Sheets error:", sheetsErr?.message || sheetsErr);
      }
    }

    res.json({
      success: true,
      submission: newSubmission,
      totalCount: formSubmissions.length,
      emailNotification: emailResult,
      googleSheets: googleSheetsResult,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to record submission" });
  }
});

// API: Connect Gmail OAuth for Owner Email Alerts
app.post("/api/gmail/connect", async (req, res) => {
  try {
    const { accessToken } = req.body;
    if (!accessToken) {
      return res.status(400).json({ error: "Access token is required to connect Gmail alerts" });
    }
    saveGmailToken(accessToken);

    // Send a test registration alert to verify setup
    const testResult = await sendSubmissionEmailNotification(
      {
        id: "test-alert",
        source: "B2B Brand Portal",
        timestamp: new Date().toISOString(),
        nameOrBrand: "Sample Brand Registration Alert",
        email: OWNER_EMAIL,
        representativeOrRole: "Website Owner / Admin",
        websiteOrCurrency: "https://maisonchromora.com",
        locationOrHeadquarters: "Tunis, Tunisia",
        categoryOrStyleVibe: "Haute Couture & Silks",
        primaryNeedOrReason: "Gmail Alert Verification Test",
        platformOrFrequency: "Live Web Registration",
        volumeOrExpectedFeatures: "Instant Direct Email Alert",
        feedbackAndNotes: "Gmail notification setup completed successfully!",
        status: "Approved VIP",
        vipCodeOrAppId: "CHROMORA-TEST-100",
      },
      accessToken
    );

    res.json({
      success: true,
      emailSent: testResult.success,
      messageId: testResult.messageId,
      ownerEmail: OWNER_EMAIL,
      message: testResult.success
        ? `Gmail notification gateway active! Test email sent to ${OWNER_EMAIL}`
        : `Token saved, but email failed: ${testResult.error}`,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to connect Gmail" });
  }
});

// API: Send Test Email Alert to Owner
app.post("/api/gmail/send-test", async (req, res) => {
  try {
    let accessToken = req.body.accessToken || getStoredGmailToken();
    if (!accessToken) {
      return res.status(400).json({
        success: false,
        error: "No stored Gmail OAuth token found. Please click 'Authorize Email Alerts' in the Owner Control Center to sign in once with Google.",
      });
    }

    const testResult = await sendSubmissionEmailNotification(
      {
        id: `test-${Date.now()}`,
        source: "B2B Brand Portal (Test Email)",
        timestamp: new Date().toISOString(),
        nameOrBrand: "Maison Chromora Test Partner Brand",
        email: OWNER_EMAIL,
        representativeOrRole: "Creative Director / Owner",
        websiteOrCurrency: "https://maisonchromora.com | USD",
        locationOrHeadquarters: "Tunis, Tunisia / Paris, France",
        categoryOrStyleVibe: "Haute Couture & Silk Collections",
        primaryNeedOrReason: "Virtual Fitting Room & Try-On Widget for Storefront",
        platformOrFrequency: "Shopify Plus / Weekly Drops",
        volumeOrExpectedFeatures: "5,000+ Virtual Try-Ons / month",
        feedbackAndNotes: "Automated registration notification test completed successfully!",
        status: "Approved VIP",
        vipCodeOrAppId: "CHROMORA-VIP-888",
      },
      accessToken
    );

    if (testResult.success) {
      res.json({
        success: true,
        message: `Test email successfully dispatched to ${OWNER_EMAIL}! Check your inbox.`,
        messageId: testResult.messageId,
      });
    } else {
      res.status(500).json({
        success: false,
        error: testResult.error || "Failed to send test email.",
      });
    }
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || "Failed to send test email" });
  }
});

// API: Check Gmail Notification Status
app.get("/api/gmail/status", (req, res) => {
  const token = getStoredGmailToken();
  res.json({
    connected: !!token,
    ownerEmail: OWNER_EMAIL,
  });
});

// API: Initialize or connect a Google Spreadsheet
app.post("/api/google-sheets/connect", async (req, res) => {
  try {
    const { accessToken, spreadsheetId } = req.body;
    if (!accessToken) {
      return res.status(400).json({ error: "Access token is required for Google Sheets connection" });
    }

    globalAccessToken = accessToken;
    const sheetInfo = await getOrCreateSpreadsheet(accessToken, spreadsheetId);
    saveSheetsConfig({ accessToken, spreadsheetId: sheetInfo.spreadsheetId });

    // Automatically sync all accumulated submissions into the sheet upon connecting
    let syncResult = null;
    if (formSubmissions.length > 0) {
      try {
        syncResult = await syncAllSubmissionsToSheet(accessToken, formSubmissions, sheetInfo.spreadsheetId);
      } catch (syncErr: any) {
        console.error("Bulk sync error during connect:", syncErr?.message || syncErr);
      }
    }

    res.json({ success: true, ...sheetInfo, syncedCount: syncResult?.count || 0 });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to connect Google Spreadsheet" });
  }
});

// API: Sync all existing submissions to Google Sheets
app.post("/api/google-sheets/sync-all", async (req, res) => {
  try {
    const { accessToken, spreadsheetId } = req.body;
    const activeToken = accessToken || globalAccessToken;
    if (!activeToken) {
      return res.status(400).json({ error: "No active Google OAuth token available for sync. Owner authentication required." });
    }

    if (accessToken) globalAccessToken = accessToken;
    const result = await syncAllSubmissionsToSheet(activeToken, formSubmissions, spreadsheetId);
    saveSheetsConfig({ accessToken: activeToken, spreadsheetId: result.spreadsheetId });
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to sync submissions to Google Sheets" });
  }
});

// API: Get Google Sheets Connection Status
app.get("/api/google-sheets/status", (req, res) => {
  const activeId = getGlobalSpreadsheetId();
  res.json({
    connected: !!activeId,
    spreadsheetId: activeId,
    spreadsheetUrl: activeId ? `https://docs.google.com/spreadsheets/d/${activeId}` : null,
  });
});

// API: Get all submissions
app.get("/api/submissions", (req, res) => {
  res.json({ submissions: formSubmissions });
});

// API: Export to Excel .xlsx file
app.get("/api/submissions/export/xlsx", async (req, res) => {
  try {
    const XLSX = await import("xlsx");
    const formattedData = formSubmissions.map((sub, idx) => ({
      "#": idx + 1,
      "SOURCE TYPE": sub.source,
      "SUBMISSION ID / CODE": sub.vipCodeOrAppId,
      "DATE & TIME": new Date(sub.timestamp).toLocaleString(),
      "NAME / BRAND NAME": sub.nameOrBrand,
      "EMAIL ADDRESS": sub.email,
      "REPRESENTATIVE / ROLE": sub.representativeOrRole,
      "WEBSITE / CURRENCY": sub.websiteOrCurrency,
      "LOCATION / HQ": sub.locationOrHeadquarters,
      "CATEGORY / STYLE VIBE": sub.categoryOrStyleVibe,
      "PRIMARY NEED / REASON": sub.primaryNeedOrReason,
      "PLATFORM / FREQUENCY": sub.platformOrFrequency,
      "EXPECTED VOLUME / FEATURES": sub.volumeOrExpectedFeatures,
      "FEEDBACKS & NOTES": sub.feedbackAndNotes,
      "VIP STATUS": sub.status,
    }));

    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Maison Submissions");

    const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });

    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", `attachment; filename="Maison_Chromora_Submissions_${Date.now()}.xlsx"`);
    res.send(buffer);
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to export Excel file" });
  }
});

// High-end fashion imagery curated links for category fallbacks
const FALLBACK_FASHION_IMAGES = {
  gala: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
  techwear: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
  traditional: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
  streetwear: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
  minimalist: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=800&q=80",
  casual: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80",
};

// API: Stylist recommendation endpoint
app.post("/api/stylist", async (req, res) => {
  try {
    const { occasion, language, styleVibe, currency, currentOutfit } = req.body;

    if (!ai) {
      return res.status(500).json({
        error: "GEMINI_API_KEY environment variable is not configured. Please add it via AI Studio Secrets Panel.",
      });
    }

    const langPromptMap = {
      en: "Provide responses in poetic English. Make sure brand names are luxurious.",
      fr: "Fournissez vos réponses dans un français poétique et élégant digne de la haute couture.",
      ar: "قدم الإجابات بلغة عربية شاعرة وراقية تناسب دور الأزياء الراقية.",
    };

    const currencySymbol = currency || "TND";
    const systemInstruction = `You are the Chief Creative Director and Haute Couture AI Stylist at Maison Chromora (located in Tunis and serving world clients).
Your style philosophy merges ancient Mediterranean heritage (silks, drapes, handcrafted silver) with avant-garde futuristic techwear.
You will receive styling requests with occasion, style vibrations, and target currency (${currencySymbol}).
Analyze the prompt with absolute artistic precision. 
Return your styling recommendation in a highly structured JSON format matching the requested schema.
Ensure your response reads like a bespoke boutique stylist.

Guidelines for outputs:
- Title: A brief luxury name for the outfit (e.g. "Elixir of Carthage", "Neon Jasmine", "Sirocco Midnight").
- Palette: 3 to 4 coordinated luxurious colors with poetic names and accurate HEX codes (e.g. "Murex Purple" with HEX #4A1525).
- Pieces: Define 4 styled pieces (e.g. Outerwear, Drape/Inner, Footwear, Accessory). Each item must have:
  - name: unique design name
  - category: e.g. "Outerwear", "Inner Drape", "Footwear", "Accessory"
  - description: artistic material description (e.g., "Hand-woven organic silk draped with silver threads")
  - brand: luxurious fictional or partner label (e.g. "Chromora Atelier", "Carthage Heritage", "Maison El-Couture")
  - price: realistic luxury price in ${currencySymbol} (e.g., "450 ${currencySymbol}")
- Designer Notes: 2-3 sentences explaining why this look perfectly balances the occasion and vibe, adding advice on drape style and posture.
- Color Theory: A deep, artistic explanation of why this specific color palette works, discussing the contrasting or complementary color values, the cultural weight of the pigments, and the mood they manifest.
- Silhouette Recommendations: Expert advice on the draping flow, tailoring structure, weight of fabrics, geometric proportion, and architectural form of the outfit to emphasize elegant posture.
${langPromptMap[language as "en" | "fr" | "ar"] || langPromptMap.en}`;

    const prompt = `Style an outfit for the following occasion: "${occasion}".
Style vibe requested: "${styleVibe || "Futuristic Atelier"}".
${currentOutfit ? `The user is already wearing: "${currentOutfit}". Suggest completing pieces.` : ""}
Target currency: ${currencySymbol}.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Luxurious outfit title." },
            palette: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING, description: "Poetic color name." },
                  hex: { type: Type.STRING, description: "Valid hex code starting with #" },
                },
                required: ["name", "hex"],
              },
            },
            pieces: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  name: { type: Type.STRING },
                  description: { type: Type.STRING },
                  brand: { type: Type.STRING },
                  price: { type: Type.STRING },
                },
                required: ["category", "name", "description", "brand", "price"],
              },
            },
            designerNotes: { type: Type.STRING },
            colorTheory: { type: Type.STRING, description: "Detailed artistic analysis of the palette harmony and cultural context of colors." },
            silhouetteRecommendations: { type: Type.STRING, description: "Detailed advice on cut, flow, tailoring, and garment geometry." },
          },
          required: ["title", "palette", "pieces", "designerNotes", "colorTheory", "silhouetteRecommendations"],
        },
      },
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (error: any) {
    console.error("Stylist API Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate styling." });
  }
});

// API: Try-On Image Generation (with resilient stock photography fallback)
app.post("/api/tryon", async (req, res) => {
  try {
    const { prompt, styleVibe } = req.body;

    if (!ai) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is not configured.",
      });
    }

    // Map styleVibe to fallback keys
    let fallbackKey: keyof typeof FALLBACK_FASHION_IMAGES = "casual";
    const vibe = (styleVibe || "").toLowerCase();
    if (vibe.includes("gala") || vibe.includes("evening") || vibe.includes("classic")) {
      fallbackKey = "gala";
    } else if (vibe.includes("cyber") || vibe.includes("tech") || vibe.includes("future")) {
      fallbackKey = "techwear";
    } else if (vibe.includes("tradition") || vibe.includes("culture") || vibe.includes("tunis")) {
      fallbackKey = "traditional";
    } else if (vibe.includes("street") || vibe.includes("urban") || vibe.includes("avant")) {
      fallbackKey = "streetwear";
    } else if (vibe.includes("minimal") || vibe.includes("clean") || vibe.includes("quiet")) {
      fallbackKey = "minimalist";
    }

    const fallbackUrl = FALLBACK_FASHION_IMAGES[fallbackKey];

    try {
      // Prompt for image generation
      const imagePrompt = `High fashion editorial portrait of a professional fashion model wearing: ${prompt}. Studio lighting, luxurious, high-contrast, premium designer look, catalog quality. Style vibe: ${styleVibe || "Haute Couture"}.`;
      
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite-image",
        contents: imagePrompt,
        config: {
          imageConfig: {
            aspectRatio: "3:4",
            imageSize: "512px",
          },
        },
      });

      let base64Image = "";
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            base64Image = `data:image/png;base64,${part.inlineData.data}`;
            break;
          }
        }
      }

      if (base64Image) {
        return res.json({ imageUrl: base64Image, generated: true });
      } else {
        return res.json({ imageUrl: fallbackUrl, generated: false, note: "Using premium catalog preview" });
      }
    } catch (innerError) {
      console.log("Image generation failed, falling back to curated assets:", innerError);
      return res.json({ imageUrl: fallbackUrl, generated: false, note: "Using premium catalog preview" });
    }
  } catch (error: any) {
    console.error("Tryon API Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate try-on." });
  }
});

async function startServer() {
  // Vite Middleware for Local Dev
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Maison Chromora server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
