# Subbie Book

A simple work log and invoicing app for subcontractors. It runs in the browser and you can install it on your phone.

**Open it:** https://tymondomanko.github.io/subbie-book/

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

Everything stays on your own device, in the browser's storage. Nothing is sent anywhere. Download a backup from **My details** now and then, and use it to move to a new phone. Receipt photos aren't included in the backup.

## Files

- `index.html`: the whole app
- `sw.js`: offline support
- `manifest.webmanifest` and `icon-*.png`: what makes it installable
- `jspdf.umd.min.js`: [jsPDF](https://github.com/parallax/jsPDF) 2.5.1 (MIT), which makes the PDFs
