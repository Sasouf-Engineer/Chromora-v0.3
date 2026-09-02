import { google } from "googleapis";
import fs from "fs";
import path from "path";

// In-memory cache for active Google Spreadsheet ID
let activeSpreadsheetId: string | null = null;
const CONFIG_FILE = path.join(process.cwd(), ".sheets-config.json");

export function saveSheetsConfig(data: { accessToken?: string; spreadsheetId?: string }) {
  try {
    let current: any = {};
    if (fs.existsSync(CONFIG_FILE)) {
      current = JSON.parse(fs.readFileSync(CONFIG_FILE, "utf-8"));
    }
    const updated = { ...current, ...data, updatedAt: new Date().toISOString() };
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(updated, null, 2));
    if (data.spreadsheetId) activeSpreadsheetId = data.spreadsheetId;
  } catch (err) {
    console.error("Error saving sheets config to file:", err);
  }
}

export function loadSheetsConfig(): { accessToken: string | null; spreadsheetId: string | null } {
  try {
    if (fs.existsSync(CONFIG_FILE)) {
      const data = JSON.parse(fs.readFileSync(CONFIG_FILE, "utf-8"));
      if (data.spreadsheetId) activeSpreadsheetId = data.spreadsheetId;
      return {
        accessToken: data.accessToken || null,
        spreadsheetId: data.spreadsheetId || null,
      };
    }
  } catch (err) {
    console.error("Error loading sheets config from file:", err);
  }
  return { accessToken: null, spreadsheetId: null };
}

const SPREADSHEET_TITLE = "Maison Chromora - Submissions Registry";
const BRAND_TAB = "Brand Portal (B2B)";
const WAITING_LIST_TAB = "Waiting List (B2C)";

const BRAND_HEADERS = [
  "Timestamp",
  "Application ID",
  "Source",
  "Brand Name",
  "Contact Email",
  "Representative Name & Role",
  "Website URL",
  "Headquarters / Location",
  "Category",
  "Primary B2B Need",
  "Current E-Commerce Platform",
  "Expected Monthly Try-On Volume",
  "Brand Vision & Notes",
  "Status",
];

const WAITING_LIST_HEADERS = [
  "Timestamp",
  "VIP Pass Code",
  "Source",
  "Full Name",
  "Contact Email",
  "Preferred Currency",
  "Location / City",
  "Style Vibe",
  "Primary Need / Reason",
  "Shopping Frequency",
  "Expected Features",
  "Feedback & Wishlist",
  "Status",
];

export interface FormSubmissionData {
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
  status: string;
  vipCodeOrAppId: string;
}

export function setGlobalSpreadsheetId(id: string) {
  activeSpreadsheetId = id;
}

export function getGlobalSpreadsheetId(): string | null {
  return activeSpreadsheetId;
}

/**
 * Ensures a Google Spreadsheet exists with separate sheets for Brand Portal and Waiting List.
 * If activeSpreadsheetId is not set or invalid, creates a new one.
 */
export async function getOrCreateSpreadsheet(accessToken: string, customSpreadsheetId?: string) {
  const auth = new google.auth.OAuth2();
  auth.setCredentials({ access_token: accessToken });
  const sheets = google.sheets({ version: "v4", auth });

  const targetId = customSpreadsheetId || activeSpreadsheetId;

  if (targetId) {
    try {
      // Validate existing spreadsheet
      const metadata = await sheets.spreadsheets.get({ spreadsheetId: targetId });
      if (metadata.data.spreadsheetId) {
        activeSpreadsheetId = metadata.data.spreadsheetId;

        // Check if required tabs exist
        const existingTabs = metadata.data.sheets?.map((s) => s.properties?.title) || [];
        const missingTabs: string[] = [];
        if (!existingTabs.includes(BRAND_TAB)) missingTabs.push(BRAND_TAB);
        if (!existingTabs.includes(WAITING_LIST_TAB)) missingTabs.push(WAITING_LIST_TAB);

        if (missingTabs.length > 0) {
          await sheets.spreadsheets.batchUpdate({
            spreadsheetId: targetId,
            requestBody: {
              requests: missingTabs.map((tabTitle) => ({
                addSheet: {
                  properties: { title: tabTitle, gridProperties: { frozenRowCount: 1 } },
                },
              })),
            },
          });

          if (missingTabs.includes(BRAND_TAB)) {
            await sheets.spreadsheets.values.update({
              spreadsheetId: targetId,
              range: `'${BRAND_TAB}'!A1:N1`,
              valueInputOption: "USER_ENTERED",
              requestBody: { values: [BRAND_HEADERS] },
            });
          }
          if (missingTabs.includes(WAITING_LIST_TAB)) {
            await sheets.spreadsheets.values.update({
              spreadsheetId: targetId,
              range: `'${WAITING_LIST_TAB}'!A1:M1`,
              valueInputOption: "USER_ENTERED",
              requestBody: { values: [WAITING_LIST_HEADERS] },
            });
          }
        }

        saveSheetsConfig({ accessToken, spreadsheetId: activeSpreadsheetId });
        return {
          spreadsheetId: activeSpreadsheetId,
          spreadsheetUrl: `https://docs.google.com/spreadsheets/d/${activeSpreadsheetId}`,
        };
      }
    } catch (err) {
      console.log("Stored spreadsheet ID not accessible, creating a new sheet...", err);
    }
  }

  // Create a new spreadsheet with separate tabs for Brand Portal and Waiting List
  const response = await sheets.spreadsheets.create({
    requestBody: {
      properties: {
        title: SPREADSHEET_TITLE,
      },
      sheets: [
        {
          properties: {
            title: BRAND_TAB,
            gridProperties: { frozenRowCount: 1 },
          },
        },
        {
          properties: {
            title: WAITING_LIST_TAB,
            gridProperties: { frozenRowCount: 1 },
          },
        },
      ],
    },
  });

  const newSpreadsheetId = response.data.spreadsheetId;
  if (!newSpreadsheetId) {
    throw new Error("Failed to create Google Spreadsheet");
  }

  activeSpreadsheetId = newSpreadsheetId;

  // Set headers for both tabs
  await sheets.spreadsheets.values.update({
    spreadsheetId: newSpreadsheetId,
    range: `'${BRAND_TAB}'!A1:N1`,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [BRAND_HEADERS],
    },
  });

  await sheets.spreadsheets.values.update({
    spreadsheetId: newSpreadsheetId,
    range: `'${WAITING_LIST_TAB}'!A1:M1`,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [WAITING_LIST_HEADERS],
    },
  });

  saveSheetsConfig({ accessToken, spreadsheetId: newSpreadsheetId });

  return {
    spreadsheetId: newSpreadsheetId,
    spreadsheetUrl: `https://docs.google.com/spreadsheets/d/${newSpreadsheetId}`,
  };
}

function formatSubmissionRow(submission: FormSubmissionData, isBrand: boolean): string[] {
  return isBrand
    ? [
        new Date(submission.timestamp).toLocaleString(),
        submission.vipCodeOrAppId,
        submission.source,
        submission.nameOrBrand,
        submission.email,
        submission.representativeOrRole || "-",
        submission.websiteOrCurrency || "-",
        submission.locationOrHeadquarters || "-",
        submission.categoryOrStyleVibe || "-",
        submission.primaryNeedOrReason || "-",
        submission.platformOrFrequency || "-",
        submission.volumeOrExpectedFeatures || "-",
        submission.feedbackAndNotes || "-",
        submission.status,
      ]
    : [
        new Date(submission.timestamp).toLocaleString(),
        submission.vipCodeOrAppId,
        submission.source,
        submission.nameOrBrand,
        submission.email,
        submission.websiteOrCurrency || "-",
        submission.locationOrHeadquarters || "-",
        submission.categoryOrStyleVibe || "-",
        submission.primaryNeedOrReason || "-",
        submission.platformOrFrequency || "-",
        submission.volumeOrExpectedFeatures || "-",
        submission.feedbackAndNotes || "-",
        submission.status,
      ];
}

/**
 * Appends a form submission to the appropriate Google Sheet tab based on source (Brand Portal vs Waiting List)
 */
export async function appendToGoogleSheet(
  accessToken: string,
  submission: FormSubmissionData,
  customSpreadsheetId?: string
) {
  const { spreadsheetId, spreadsheetUrl } = await getOrCreateSpreadsheet(accessToken, customSpreadsheetId);

  const auth = new google.auth.OAuth2();
  auth.setCredentials({ access_token: accessToken });
  const sheets = google.sheets({ version: "v4", auth });

  const isBrand = submission.source.includes("Brand") || submission.source.includes("B2B");
  const targetTab = isBrand ? BRAND_TAB : WAITING_LIST_TAB;
  const rowValues = formatSubmissionRow(submission, isBrand);

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: `'${targetTab}'!A1`,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [rowValues],
    },
  });

  return {
    success: true,
    spreadsheetId,
    spreadsheetUrl,
    targetTab,
  };
}

/**
 * Bulk syncs all submissions in memory to Google Sheets in efficient batch operations
 */
export async function syncAllSubmissionsToSheet(
  accessToken: string,
  submissions: FormSubmissionData[],
  customSpreadsheetId?: string
) {
  const { spreadsheetId, spreadsheetUrl } = await getOrCreateSpreadsheet(accessToken, customSpreadsheetId);

  const auth = new google.auth.OAuth2();
  auth.setCredentials({ access_token: accessToken });
  const sheets = google.sheets({ version: "v4", auth });

  const brandRows: string[][] = [];
  const waitingListRows: string[][] = [];

  for (const sub of submissions) {
    const isBrand = sub.source.includes("Brand") || sub.source.includes("B2B");
    if (isBrand) {
      brandRows.push(formatSubmissionRow(sub, true));
    } else {
      waitingListRows.push(formatSubmissionRow(sub, false));
    }
  }

  if (brandRows.length > 0) {
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: `'${BRAND_TAB}'!A1`,
      valueInputOption: "USER_ENTERED",
      insertDataOption: "INSERT_ROWS",
      requestBody: { values: brandRows },
    });
  }

  if (waitingListRows.length > 0) {
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: `'${WAITING_LIST_TAB}'!A1`,
      valueInputOption: "USER_ENTERED",
      insertDataOption: "INSERT_ROWS",
      requestBody: { values: waitingListRows },
    });
  }

  return {
    success: true,
    count: submissions.length,
    spreadsheetId,
    spreadsheetUrl,
  };
}
