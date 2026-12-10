/**
 * IntaGrit website — Contact form → Google Sheet + email.
 *
 * Every enquiry sent from the /contact page is saved as a new row in the
 * Google Sheet this script is attached to, and emailed to NOTIFY_EMAIL.
 *
 * ONE-TIME SETUP (about 5 minutes, in the Google account that should own the data):
 *   1. Create a new Google Sheet, e.g. "IntaGrit website enquiries".
 *   2. In the sheet: Extensions → Apps Script. Delete the sample code, paste
 *      this whole file in, and click Save.
 *   3. Deploy → New deployment → gear icon → Web app.
 *        Execute as:      Me
 *        Who has access:  Anyone
 *      Click Deploy, then Authorize access and allow the permissions
 *      (it needs to edit this sheet and send email as you).
 *   4. Copy the Web app URL (it ends in /exec) into CONTACT_FORM_URL in
 *      src/lib/contact.ts, then rebuild and redeploy the website.
 *
 * Changing this script later: Deploy → Manage deployments → edit (pencil) →
 * Version: New version → Deploy. The URL stays the same.
 *
 * Responses are JSON, always HTTP 200 (Apps Script cannot set a status):
 *   {"ok":true}  or  {"ok":false,"errors":{field:message}}  or  {"ok":false}
 */

const NOTIFY_EMAIL = "intagrit.info@gmail.com";
const SHEET_NAME = "Website enquiries";
const HEADERS = ["Received", "Name", "Email", "Phone", "Service", "Message", "Website"];

/** Cap on enquiries per hour, so a spam run cannot burn the daily email quota. */
const MAX_PER_HOUR = 60;

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Bots: the honeypot is filled, or the form was sent faster than a person
  // could type it. Answer "ok" so they get no signal to adapt to.
  const elapsed = Number(p._elapsed);
  if (text(p.website, 200) !== "" || (p._elapsed && elapsed < 2500)) {
    return json({ ok: true });
  }

  const enquiry = {
    name: line(p.name, 120),
    email: line(p.email, 190),
    phone: line(p.phone, 40),
    service: line(p.service, 120),
    message: text(p.message, 5000),
    site: line(p.site, 120),
  };

  const errors = {};
  if (enquiry.name.length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (enquiry.message.length < 10) {
    errors.message = "Please tell us a little more about what you need.";
  }
  if (Object.keys(errors).length) return json({ ok: false, errors: errors });

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
  } catch (err) {
    return json({ ok: false });
  }

  try {
    if (overHourlyLimit()) return json({ ok: false });
    sheet().appendRow([
      new Date(),
      cell(enquiry.name),
      cell(enquiry.email),
      cell(enquiry.phone),
      cell(enquiry.service),
      cell(enquiry.message),
      cell(enquiry.site),
    ]);
  } catch (err) {
    console.error("Could not save the enquiry: " + err);
    return json({ ok: false });
  } finally {
    lock.releaseLock();
  }

  // The row is saved, so a mail failure (e.g. daily quota) still counts as
  // received: the enquiry is in the sheet either way.
  try {
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      replyTo: enquiry.email,
      name: "IntaGrit Website",
      subject: "Website enquiry from " + enquiry.name,
      body: [
        "New enquiry from the website",
        "",
        "Name:    " + enquiry.name,
        "Email:   " + enquiry.email,
        "Phone:   " + (enquiry.phone || "-"),
        "Service: " + (enquiry.service || "-"),
        "Website: " + (enquiry.site || "-"),
        "",
        "Message:",
        enquiry.message,
        "",
        "All enquiries: " + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
      ].join("\n"),
    });
  } catch (err) {
    console.error("Saved the enquiry but could not email it: " + err);
  }

  return json({ ok: true });
}

/** Opening the URL in a browser shows this, which confirms the deployment works. */
function doGet() {
  return json({ ok: true, service: "IntaGrit contact form" });
}

/** The enquiries tab, created with a bold, frozen header row on first use. */
function sheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let tab = book.getSheetByName(SHEET_NAME);
  if (!tab) tab = book.insertSheet(SHEET_NAME);
  if (tab.getLastRow() === 0) {
    tab.appendRow(HEADERS);
    tab.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    tab.setFrozenRows(1);
  }
  return tab;
}

function overHourlyLimit() {
  const cache = CacheService.getScriptCache();
  const key = "enquiries-" + Math.floor(Date.now() / 3600000);
  const count = Number(cache.get(key) || 0);
  if (count >= MAX_PER_HOUR) return true;
  cache.put(key, String(count + 1), 3700);
  return false;
}

/** A submitted value as trimmed text, capped at max characters. */
function text(value, max) {
  return String(value == null ? "" : value).replace(/\u0000/g, "").slice(0, max).trim();
}

/** Same as text(), with line breaks removed: these values are single-line. */
function line(value, max) {
  return text(value, max).replace(/[\r\n\t]+/g, " ").trim();
}

/**
 * Stops a visitor's text being run as a spreadsheet formula (e.g. a name
 * typed as =IMPORTXML(...)). The leading apostrophe is not shown in the
 * sheet; it only tells Sheets to keep the value as plain text.
 */
function cell(value) {
  return /^[=+\-@\t\r]/.test(value) ? "'" + value : value;
}

function json(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON
  );
}
