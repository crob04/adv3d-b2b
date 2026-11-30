# Advanced 3D B2B campaign

Production and white-label manufacturing landing page at
https://b2b.advanc3dinc.com/. This is a campaign, not an order portal.

## Run
- `npm ci`
- `npm run dev` or `npm run build && npm start`
- `npm run lint` and `npx tsc --noEmit`

## Intake and cutover
- Production starts at the existing main-site Contact Us page; it handles the actual inquiry. Only allowlisted UTM keys carry across. The GA event is a click, not a submission.
- White-label has a separate briefing section and drafts an email using the previously published partnership address; mailbox delivery was not verified. The existing Contact Us page is the web alternative. No customer emails are sent by this site.
- No confidential drawings should go into a generic form before an appropriate transfer process is agreed.
- When the new main site goes live, verify the root `/services/production-3d-printing/`, `/services/white-label-manufacturing/`, `/capabilities/`, and `/request-a-quote/` routes, then update links after checking intake and campaign attribution. Never link to unpublished staging paths.

## Asset provenance
The locally bundled Advanced 3D logo and reinforced bracket photo are the same artwork used on the company's November 2026 site review. Bracket image credit is Advanced 3D. The image illustrates a printed geometry and does not represent a documented customer case or quantitative performance claim. Both assets are served by the campaign itself; no runtime staging requests. Fonts are locally bundled under the included OFL notices.
