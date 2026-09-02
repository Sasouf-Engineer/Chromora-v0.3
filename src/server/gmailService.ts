import { google } from "googleapis";
import fs from "fs";
import path from "path";

const CONFIG_FILE = path.join(process.cwd(), ".gmail-config.json");
export const OWNER_EMAIL = "contact@chromora-ai.com";

let storedAccessToken: string | null = null;

export function saveGmailToken(token: string) {
  try {
    storedAccessToken = token;
    fs.writeFileSync(CONFIG_FILE, JSON.stringify({ accessToken: token, updatedAt: new Date().toISOString() }, null, 2));
  } catch (err) {
    console.error("Error saving Gmail config:", err);
  }
}

export function loadGmailToken(): string | null {
  try {
    if (fs.existsSync(CONFIG_FILE)) {
      const data = JSON.parse(fs.readFileSync(CONFIG_FILE, "utf-8"));
      if (data.accessToken) {
        storedAccessToken = data.accessToken;
        return data.accessToken;
      }
    }
  } catch (err) {
    console.error("Error loading Gmail config:", err);
  }
  return null;
}

export function getStoredGmailToken(): string | null {
  return storedAccessToken || loadGmailToken();
}

export interface FormSubmissionData {
  id: string;
  source: string;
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
  status: string;
  vipCodeOrAppId: string;
}

export async function sendSubmissionEmailNotification(
  submission: FormSubmissionData,
  tokenOverride?: string | null
): Promise<{ success: boolean; messageId?: string; error?: string }> {
  const tokenToUse = tokenOverride || storedAccessToken || loadGmailToken();

  const isB2B = submission.source.includes("Brand") || submission.source.includes("B2B");
  const portalName = isB2B ? "Brand Portal (B2B Partner)" : "Customer Waiting List (B2C VIP)";
  const categoryLabel = isB2B ? "B2B BRAND PARTNER REGISTRATION" : "B2C CUSTOMER VIP WAITING LIST";

  const emailSubject = `🚨 New Registration [${categoryLabel}]: ${submission.nameOrBrand}`;

  const emailBodyLines = [
    `MAISON CHROMORA - NEW FORM SUBMISSION NOTIFICATION`,
    `============================================================`,
    ``,
    `Great news! A new entry was just submitted on Maison Chromora.`,
    ``,
    `🏷️ REGISTRATION CATEGORY: ${categoryLabel}`,
    `📅 DATE & TIME: ${new Date(submission.timestamp).toLocaleString("en-US", { timeZoneName: "short" })}`,
    `🔑 VIP CODE / APP ID: ${submission.vipCodeOrAppId}`,
    ``,
    `------------------------------------------------------------`,
    `📋 ALL SUBMITTED FORM ANSWERS & APPLICANT DATA`,
    `------------------------------------------------------------`,
    `1. Name / Brand Title        : ${submission.nameOrBrand}`,
    `2. Contact Email             : ${submission.email}`,
    `3. Representative & Role     : ${submission.representativeOrRole || "N/A"}`,
    `4. Website / Currency        : ${submission.websiteOrCurrency || "N/A"}`,
    `5. Location / Headquarters   : ${submission.locationOrHeadquarters || "N/A"}`,
    `6. Fashion Segment / Vibe    : ${submission.categoryOrStyleVibe || "N/A"}`,
    `7. Primary Need / Reason     : ${submission.primaryNeedOrReason || "N/A"}`,
    `8. Platform / Frequency      : ${submission.platformOrFrequency || "N/A"}`,
    `9. Volume / Expected Features: ${submission.volumeOrExpectedFeatures || "N/A"}`,
    `10. Vision, Wishlist & Notes : ${submission.feedbackAndNotes || "N/A"}`,
    `11. Application Status       : ${submission.status}`,
    `------------------------------------------------------------`,
    ``,
    `💡 Tip: You can reply directly to this email to contact ${submission.nameOrBrand} (${submission.email}).`,
    ``,
    `-- `,
    `Maison Chromora Automated Notification System`,
    `Owner Portal: contact@chromora-ai.com`,
  ];

  const fullText = emailBodyLines.join("\n");

  if (!tokenToUse) {
    console.log("=== EMAIL NOTIFICATION LOGGED (Owner Authorization Pending) ===");
    console.log(`To: ${OWNER_EMAIL}`);
    console.log(`Subject: ${emailSubject}`);
    console.log(fullText);
    console.log("===============================================================");
    return {
      success: false,
      error: "No active Gmail OAuth token available. Click 'Authorize Email Alerts' in the Owner Control Center.",
    };
  }

  try {
    const auth = new google.auth.OAuth2();
    auth.setCredentials({ access_token: tokenToUse });
    const gmail = google.gmail({ version: "v1", auth });

    const rawEmailLines = [
      `From: Maison Chromora <${OWNER_EMAIL}>`,
      `To: ${OWNER_EMAIL}`,
      `Reply-To: ${submission.nameOrBrand} <${submission.email}>`,
      `Subject: ${emailSubject}`,
      `Content-Type: text/plain; charset=utf-8`,
      `MIME-Version: 1.0`,
      ``,
      fullText,
    ].join("\r\n");

    const encodedMessage = Buffer.from(rawEmailLines)
      .toString("base64")
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");

    const response = await gmail.users.messages.send({
      userId: "me",
      requestBody: {
        raw: encodedMessage,
      },
    });

    console.log(`✅ Email notification sent to ${OWNER_EMAIL} for ${submission.nameOrBrand} (Msg ID: ${response.data.id})`);
    return { success: true, messageId: response.data.id || undefined };
  } catch (err: any) {
    console.error("Failed to send email notification via Gmail API:", err?.message || err);
    return { success: false, error: err?.message || "Failed to send email via Gmail API" };
  }
}
