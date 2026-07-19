/**
 * Google Apps Script — ZENTAR Contact Form to Google Sheets
 *
 * HOW TO DEPLOY:
 * 1. Go to https://script.google.com
 * 2. Create a new project
 * 3. Paste this entire file into the editor (Code.gs)
 * 4. Replace "YOUR_SHEET_ID_HERE" with your Google Sheet ID
 *    (the long ID from the sheet URL: https://docs.google.com/spreadsheets/d/<ID>/edit)
 * 5. Save and click Deploy > New Deployment
 * 6. Choose type: "Web app"
 * 7. Set "Execute as: Me" and "Who has access: Anyone"
 * 8. Deploy and COPY THE WEB APP URL
 * 9. Set that URL as GOOGLE_SHEETS_WEBHOOK_URL in your .env.local
 *
 * The sheet will auto-create columns on first submission.
 */

const SHEET_ID = "YOUR_SHEET_ID_HERE";
const SHEET_NAME = "Contact Submissions";

function getSheet() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(["Timestamp", "Name", "Email", "Company", "Message"]);
  }
  return sheet;
}

function doPost(e: any) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getSheet();
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.name,
      data.email,
      data.company || "",
      data.message,
    ]);
    return ContentService.createTextOutput(
      JSON.stringify({ success: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err: any) {
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: err.message })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ status: "ok", message: "ZENTAR Contact Form webhook is running." })
  ).setMimeType(ContentService.MimeType.JSON);
}
