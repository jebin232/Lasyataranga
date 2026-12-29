/**
 * Lasyataranga Dance Academy — Google Sheet + Email Notification Receiver
 * ------------------------------------------------------------------------
 * 1. Open Google Sheets (sheets.new) while signed into lasyatarangadanceacademy@gmail.com
 * 2. Name the sheet: "Lasyataranga Dance Academy - Inquiries"
 * 3. Click Extensions -> Apps Script
 * 4. Delete any existing code in Code.gs and paste this ENTIRE file
 * 5. Click Deploy -> New deployment
 *    - Select type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. Click Deploy -> Authorize access (allow Sheets & Gmail)
 * 7. Copy the Web app URL (ends with /exec) and paste it into script.js:
 *      const GOOGLE_SHEET_WEBHOOK_URL = 'YOUR_WEB_APP_URL_HERE';
 */

const NOTIFY_EMAIL = 'lasyatarangadanceacademy@gmail.com';
const SHEET_NAME = 'Inquiries';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || '{}');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);

    // Create sheet & styled header row on first submission
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      const headers = [
        'Timestamp',
        'Source Form',
        'Selected Track',
        'Student Full Name',
        'Contact Number',
        'Email Address',
        'Preferred Weekend Schedule',
        'Notes / Questions'
      ];
      sheet.appendRow(headers);
      const headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setBackground('#740010');
      headerRange.setFontColor('#F6E3B8');
      headerRange.setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    const timestamp = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd MMM yyyy, hh:mm a');
    const row = [
      timestamp,
      data.source || 'Website Form',
      data.track || '',
      data.name || '',
      data.phone ? "'" + String(data.phone) : '', // keeps leading +91 intact in Sheets
      data.email || '',
      data.schedule || '',
      data.notes || ''
    ];
    sheet.appendRow(row);

    // Send instant email alert to lasyatarangadanceacademy@gmail.com
    const subject = `New ${data.source || 'Inquiry'} — ${data.name || data.email || 'Lasyataranga Dance Academy'}`;
    const body = [
      'Namaste,',
      '',
      'A new inquiry was submitted on the Lasyataranga Dance Academy website:',
      '',
      `• Time: ${timestamp} (IST)`,
      `• Source: ${data.source || 'Website Form'}`,
      `• Track: ${data.track || '—'}`,
      `• Full Name: ${data.name || '—'}`,
      `• Phone: ${data.phone || '—'}`,
      `• Email: ${data.email || '—'}`,
      `• Preferred Schedule: ${data.schedule || '—'}`,
      `• Notes / Questions: ${data.notes || '—'}`,
      '',
      `View all rows in Google Sheets: ${ss.getUrl()}`,
      '',
      '— Lasyataranga Dance Academy Website'
    ].join('\n');

    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: subject,
      body: body,
      replyTo: data.email || NOTIFY_EMAIL
    });

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional quick GET test in browser to verify deployment is live
function doGet() {
  return ContentService
    .createTextOutput('Lasyataranga Dance Academy inquiry webhook is active.')
    .setMimeType(ContentService.MimeType.TEXT);
}
