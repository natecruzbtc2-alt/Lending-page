# VaultX Consulting website

Static responsive website for GitHub Pages.

## Files
- `index.html`: landing page
- `styles.css`: responsive black-and-gold styling
- `script.js`: mobile navigation and form handling
- `config.js`: optional form endpoint configuration
- `privacy.html`: privacy notice starter template (must be completed/reviewed)
- `thank-you.html`: form confirmation page
- `CNAME`: existing custom-domain mapping (preserved)

## Before launch
1. Complete the privacy notice with the legal business identity, address, privacy contact, actual providers, retention schedule and applicable provincial requirements. Obtain legal/privacy review, particularly if operating in Quebec.
2. Configure a reputable form provider and its endpoint in `config.js`. The form intentionally does not transmit or store information while the endpoint is blank. Do not put secret API keys in public JavaScript.
3. Configure the provider to redirect to `thank-you.html` after successful submission, or retain the current client-side redirect.
4. Create the actual workbook PDF and configure secure delivery; the website currently describes the resource but does not attach a PDF.
5. Confirm the custom domain DNS and GitHub Pages settings.

## Publish with GitHub Pages
In repository Settings → Pages, select Deploy from a branch, choose `main` and `/(root)`, then save. Keep the existing `CNAME` file if using the configured custom domain.

## Important
Educational content only. Not investment, legal or tax advice. No promise of returns or recovery of trading losses. Review all copy and privacy practices before launch.
