# VaultX CRM — access and data-handling checklist

This is an internal setup checklist for the Google Form and response spreadsheet. Complete it in the Google account that owns the form and spreadsheet. Do not publish or promote the form until the privacy notice and operating controls have been reviewed.

## 1. Secure the Google account
- [ ] Turn on two-step verification for the Google account that owns the form and CRM.
- [ ] Use a unique password and keep recovery options current.
- [ ] Do not share the account password. Give each authorized operator their own account access where possible.
- [ ] Review account security activity and remove sessions/devices you do not recognize.

## 2. Restrict the CRM spreadsheet
- [ ] Open the VaultX CRM spreadsheet and select **Share**.
- [ ] Set **General access** to **Restricted**. Do not use “Anyone with the link”.
- [ ] Keep Editor access only for people who genuinely need to manage enquiries. Use Viewer access where editing is not needed.
- [ ] Remove old, unknown or unnecessary collaborators.
- [ ] Do not publish the spreadsheet or create public response-summary links.
- [ ] Avoid downloading/exporting lead data. If an export is necessary, store it securely and delete it when no longer needed.
- [ ] Do not put passwords, broker credentials, account numbers, identity documents, exact loss amounts or other unnecessary sensitive details in the CRM or internal notes.

## 3. Check the Google Form
- [ ] Confirm the form is not restricted to an unintended audience and does not force sign-in unless you deliberately require it.
- [ ] Turn off response-summary visibility to respondents.
- [ ] Confirm the response destination is the intended VaultX CRM spreadsheet.
- [ ] Keep the workbook-request consent separate from marketing consent and any future referral-sharing consent.
- [ ] Do not enable a generic “share with partners” checkbox. Any referral consent must name the specific recipient, purpose and fields shared, and be optional.
- [ ] Submit one dummy test response, verify that it appears in the intended response tab, then delete the dummy response and any test copies.

## 4. Apps Script and integrations
- [ ] Review **Extensions → Apps Script → Triggers**. Keep only the spreadsheet form-submit trigger needed for the VaultX helper.
- [ ] Review the Apps Script project access list and remove anyone who does not need access.
- [ ] Do not add API keys, passwords or other secrets to the public website repository or client-side JavaScript.
- [ ] The current VaultX helper adds an internal lead ID/status only; it is not intended to send email or share records with partners.

## 5. Retention and deletion — choose and document before launch
The business owner must choose a retention period appropriate to the actual purpose and legal obligations; there is no universal period that this checklist can decide for you.
- [ ] Decide how long an unconverted workbook request is kept after the last interaction.
- [ ] Decide how consent records and any complaint/legal records are handled separately where a longer period is required.
- [ ] Record the approved period in the public Privacy Notice and in this internal checklist.
- [ ] Assign someone to review records and delete or securely anonymize them when due.
- [ ] Include the Form responses, spreadsheet, inbox, downloads, backups and any other copies in the deletion process.

## 6. Before public launch
- [ ] Verify the legal operator identity and that the published business address can receive privacy correspondence.
- [ ] Review Google and GitHub provider terms, data locations and cross-border processing.
- [ ] Assess applicable UK, Canadian and Quebec privacy obligations, including any required privacy impact assessment or written agreements for transfers.
- [ ] Complete and publish the Privacy Notice only after the actual practices are confirmed.
- [ ] Test the complete workbook-request journey and the privacy contact mailbox.
- [ ] Keep referral sharing and promotional email disabled until separate consent and compliance processes are approved.

**Important:** This checklist is operational guidance, not legal advice or a certification that the CRM is compliant. Do not collect live leads until the owner has completed the checks and obtained appropriate privacy/legal review.
