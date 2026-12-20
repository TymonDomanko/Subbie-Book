# Subbie Book

A simple work log and invoicing app for subcontractors. It runs in the browser and you can install it on your phone.

**Open it:** https://tymondomanko.github.io/Subbie-Book/

## What it does

- **Log your hours** by company and site. Clock in and out, log breaks, or type start and finish times.
- **Rates per company.** Set weekday, Saturday, Sunday and evening rates, plus a minimum call.
- **Reimbursements.** Add things like parking, with a photo of the receipt.
- **Invoices.** Turn the work you haven't billed yet into an invoice, edit any part of it, and save or share it as a PDF. Receipt photos get added as extra pages.
- **Your details and logo** print on every invoice, along with your bank details.

## Install on your phone

- **iPhone:** open the link in Safari, tap Share, then "Add to Home Screen".
- **Android:** open the link in Chrome and tap "Install app" (or Menu → Install app).

It works offline once installed.

## Your data

Everything stays on your own device, in the browser's storage. There's no account and no server.

- **Sync:** tap **Sync** on two devices (phone or computer) and scan a code each way. They connect directly and swap everything, including receipt photos and things you deleted. Works best on the same wifi. A public STUN server (Google's) helps the two devices find each other; your data never goes through it.
- **Backup:** **My details → Back up now** saves a file (to Drive, iCloud or Files on a phone). **Restore** can merge it in or replace everything.
- **Use my location** sends your GPS position to OpenStreetMap's address lookup to get the street name. Nothing else is sent.

## Files

- `index.html`: the whole app
- `sw.js`: offline support
- `manifest.webmanifest` and `icon-*.png`: what makes it installable
- `jspdf.umd.min.js`: [jsPDF](https://github.com/parallax/jsPDF) 2.5.1 (MIT), which makes the PDFs
- `qrcode.js`: [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 1.4.4 (MIT), sync codes
- `jsQR.js`: [jsQR](https://github.com/cozmo/jsQR) 1.4.0 (Apache 2.0), scans sync codes on devices without a built-in scanner
