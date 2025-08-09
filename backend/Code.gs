const SPREADSHEET_ID = "1xJURQfOXTFTJHTMAoI1OJJkZLPkQzFAgraGHWyNM22g";
const DASHBOARD_SHEET = "Dashboard";

function setCorsHeaders(output) {
  return output
    .setMimeType(ContentService.MimeType.JSON)
    .setHeader("Access-Control-Allow-Origin", "*")
    .setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
    .setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function doOptions() {
  return setCorsHeaders(ContentService.createTextOutput(""));
}

function doGet(e) {
  const output = ContentService.createTextOutput();
  const action = e.parameter.action || "";

  try {
    let result;
    if (action === "getDashboardData") {
      result = getDashboardData();
    } else {
      result = { message: "No valid action provided", action };
    }
    return setCorsHeaders(output.setContent(JSON.stringify(result)));
  } catch (err) {
    return setCorsHeaders(output.setContent(JSON.stringify({ error: err.message })));
  }
}

function getDashboardData() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheetByName(DASHBOARD_SHEET);
  if (!sheet) throw new Error(`Sheet "${DASHBOARD_SHEET}" not found`);

  const data = sheet.getDataRange().getValues();
  const rows = data.slice(1);

  const paymentDelayDistribution = rows.map(row => ({
    name: row[0],
    delayedSlabs: {
      _0_5_Days: row[1] || 0,
      _6_10_Days: row[2] || 0,
      _11_15_Days: row[3] || 0,
      _15_plus_Days: row[4] || 0
    }
  }));

  return { paymentDelayDistribution };
}
