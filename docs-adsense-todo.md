# AdSense — status & TODO (23 Dec 2026)

Already in place (verified in code):
- public/ads.txt exists with a real publisher line (pub-4119150710486933). Do NOT replace it unless the owner confirms this is not his AdSense account.
- Privacy Policy describes Google/third-party advertising cookies and opt-out via Google Ads Settings.
- Cookie/consent banner with separate analytics + advertising controls (src/lib/consent.ts).
- About, Contact, Privacy, Terms, Disclaimer, Cookie, AI Policy, Editorial Policy pages exist and are footer-linked.
- robots.txt allows crawlers (incl. Mediapartners-Google / AdsBot-Google) and points to sitemap.xml.

Owner (Vicky) must do himself:
1. Confirm the ads.txt publisher ID belongs to his own AdSense account; if not, replace with his real ID after creating the account.
2. Create/verify AdSense account in his own name; complete identity, tax and bank verification himself.
3. Add bharataisathi.com in AdSense and request review only after this batch is deployed.
4. Never click own ads or ask anyone to click ads.

Still to improve before/after review: keep blog fresh (2 posts/week), deepen top-10 gov guides, avoid thin/duplicate tool pages (tool pages stay noindex until they have substantial guide text — see AGENTS.md).
