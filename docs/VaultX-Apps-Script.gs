/**
 * VaultX lead CRM helper — Google Apps Script.
 * Attach to the response spreadsheet via Extensions > Apps Script.
 * Set the exact response sheet tab name in RESPONSE_SHEET.
 * This script only adds internal status columns and a lead ID.
 * It does NOT email leads, share data with partners, or decide financial suitability.
 */
const RESPONSE_SHEET = 'Form Responses 1';
const EXTRA_HEADERS = ['VaultX Lead ID','Internal Status','Partner Acceptance','Rejection Reason','Workbook Delivered At','Referral Consent Verified','Review Notes'];

function setupVaultXCrm() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(RESPONSE_SHEET);
  if (!sheet) throw new Error('Response sheet not found: ' + RESPONSE_SHEET);
  const lastCol = Math.max(sheet.getLastColumn(), 1);
  const headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(String);
  EXTRA_HEADERS.forEach(h => {
    if (!headers.includes(h)) {
      sheet.getRange(1, sheet.getLastColumn() + 1).setValue(h);
      headers.push(h);
    }
  });
  sheet.setFrozenRows(1);
  sheet.getRange(1,1,1,sheet.getLastColumn()).setFontWeight('bold');
  sheet.autoResizeColumns(1, sheet.getLastColumn());
}

function onFormSubmit(e) {
  if (!e || !e.range) throw new Error('Run this from a spreadsheet form-submit trigger, not manually.');
  const sheet = e.range.getSheet();
  if (sheet.getName() !== RESPONSE_SHEET) return;
  const headers = sheet.getRange(1,1,1,sheet.getLastColumn()).getValues()[0].map(String);
  const row = e.range.getRow();
  const idCol = headers.indexOf('VaultX Lead ID') + 1;
  const statusCol = headers.indexOf('Internal Status') + 1;
  if (idCol > 0 && !sheet.getRange(row,idCol).getValue()) {
    sheet.getRange(row,idCol).setValue('VX-' + Utilities.getUuid().slice(0,8).toUpperCase());
  }
  if (statusCol > 0 && !sheet.getRange(row,statusCol).getValue()) {
    sheet.getRange(row,statusCol).setValue('New — workbook request');
  }
}

/** Run once manually after setupVaultXCrm; grants only this spreadsheet's form-submit event. */
function installVaultxTrigger() {
  const ss = SpreadsheetApp.getActive();
  const exists = ScriptApp.getProjectTriggers().some(t =>
    t.getHandlerFunction() === 'onFormSubmit' &&
    t.getEventType() === ScriptApp.EventType.ON_FORM_SUBMIT
  );
  if (!exists) ScriptApp.newTrigger('onFormSubmit').forSpreadsheet(ss).onFormSubmit().create();
}
