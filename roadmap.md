- [x] Align sitemap, robots and page metadata with the primary www domain; verified eight rendered canonical URLs, all 114 sitemap URLs and unchanged prerender eligibility.
- [x] Correct unsupported FAQ payment/privacy/refund/model claims; verified visible answers and matching FAQ structured data, with all 67 existing tests passing.
- [x] Add shared Streetwear and Black & Gold styles to every poster mode; verified edited details, transparent-photo outlines, 24 free PNG downloads and mobile layout.
- [x] Add five Shop & Celebration poster forms and distinct Canvas layouts in square/story sizes; check all ten PNG exports and existing poster modes.
- [x] Load the saved Google web client ID for the Shorts Agent connection flow from the server environment; expose only the validated public ID to Google Identity Services.
- [x] Confirm Google sign-in is enabled and verify the signed-in YouTube connection button opens Google.
- [ ] Google recognizes the saved OAuth client, but consent is blocked by `400 origin_mismatch` in the local preview. The owner must add the app's exact website origins in Google Cloud (including the published domain and any preview origin used for testing), enable YouTube Data API v3, and finish channel consent to verify the channel read.
- [x] Add a Creator Studio workflow that turns a script into narration, visual scenes, and a downloadable MP4 with honest browser support and failure states.
- [x] Replace text-only video scenes with generated, previewable scene imagery while retaining user-uploaded photos and MP4 export.
- [x] Build no-paid-API Shorts animation with recorded Hindi narration, burned subtitles, vertical MP4 and direct YouTube upload.
- [ ] Verify a real MP4 export and YouTube upload after Chrome/Edge AVC+AAC support and Google OAuth origin/consent are available; local headless Chromium lacks the codecs, and Google Cloud still blocks consent with origin_mismatch.
- [x] Let creators publish the already-exported Creator Studio MP4 straight to YouTube without another AI generation or credit charge.
- [x] Default Creator Studio Shorts prompts to truthful contrarian first-three-second hooks, fast visual cues and seamless looping endings.
- [x] Allow up to 10,000 characters in Script to MP4 narration input and API, and clarify the existing 65-second MP4 limit in the FAQ.
- [x] Make the Script to MP4 narration box visibly larger and show its 10,000-character capacity beside the label.
- [x] Improve AI Content Creator with streamed complete packages, strict validation, preserved drafts and clear errors.
- [x] Make direct Gemini the primary provider for chat, AI tools and text AI server functions while preserving the existing streaming format; use Lovable only when Gemini is unconfigured.
- [x] Add a browser-only festival poster maker with five templates, local lead saving, watermarked download and a clearly labelled demo HD modal.
- [x] Fix the signed-in homepage 500 caused by notification channel reuse and verify repeated menu remounts without a crash.
- [x] Replace poster demo checkout with the owner's Paytm QR, ₹29 UPI link and manual WhatsApp payment confirmation.

## Phone app installation
- [x] Add manifest-only home-screen installation, matching brand icons and top-of-site announcement; desktop/mobile guidance, simulated accept/dismiss install prompts, standalone mode, all icons and navigation passed. Actual phone installation awaits publishing and a phone browser; no offline support added.

## Dependency security (December 2026)
- [x] Update listed dependency chains using scanner commands; install fixed MCP parent, PDF.js and Zod, and official SheetJS 0.20.3 tarball.
- [x] Verify all 70 regression tests, browser PDF/Excel uploads, homepage, anonymous MCP denial, generated four-tool manifest and latest build after dependency updates. Lockfile versions meet all listed floors; SheetJS tarball declares 0.20.3 (registry scanner skips URL dependencies).
- [ ] Remaining upstream blocker: pptxgenjs 4.0.1 requires image-size ^1.2.1; no published pptxgenjs release accepts the fixed image-size >2.0.2. Do not bypass ranges with overrides.

## AdSense readiness (Nov 2026)
- [x] Legal pages: refund policy (new), /privacy-policy alias, privacy policy covering AdSense/cookies/AI/payments, footer + header links
- [x] Contact form: Name/Email/Message (phone optional), support@bharataisathi.com
- [x] Cookie banner connected to Google Consent Mode (analytics + advertising)
- [x] 10 new 1000+ word Hinglish blog posts; author box, related posts, featured images
- [x] Homepage: remove invented testimonials/ratings, add How it works, 8-question FAQ, Free vs Pro pricing, public intro text
- [x] Labelled empty ad placeholders: blog sidebar, after 2nd paragraph, blog footer
- [x] Per-page title/description/og tags on every public page; sitemap + robots
- [x] Broken-link / public-access check of homepage, blog, about, contact
- [x] Fix tool and government detail pages that failed to load (500) and the top-menu dropdowns being cut off
- [ ] Owner to confirm the refund rules, Pro/Team prices and the Bengaluru address shown on Contact
- [ ] Create real AdSense ad units and paste their slot IDs (placeholders show until then)

## Plan payments (UPI)
- [x] Block admin self-review in database and review screen; verified live policy, trigger protection and another admin's approval in regression tests.
- [x] Pricing page UPI QR payment for Pro/Team (QR, UPI copy, amount, 12-digit UTR, saved submission, success message)
- [x] Activate the plan instantly on UTR submit; admin can reject fake payments to revoke the plan
- [x] Admin panel list of plan payments with verify/reject
- [x] Tests for plan payment rules

## Focused futuristic homepage
- [x] Match sample with scoped space/aurora styling, Hindi phone illustration, task box and glowing cards; preserve other pages.
- [x] Check homepage at desktop and phone sizes; tool search and links passed, About kept its original styling.

## Latest homepage reference
- [x] Match the compact opening layout, space artwork, phone and six featured cards without changing other pages.
- [x] Desktop/phone opening, search, no horizontal overflow and installation dialog checked.

## Native tool-page advertisement
- [x] Add the supplied Adsterra native banner above opted-in tool footers with advertising consent and React cleanup.
- [x] Check desktop/mobile placement, refusal/revocation, React navigation and script failure with a controlled test creative; live script request returns 200 with an empty body. Build, 70 tests and independent review passed.
- [ ] Confirm real ad fill after publishing; the supplied provider endpoint returns an empty script in this environment.

## Social Bar advertisement
- [x] Add the supplied global Social Bar at the body end, requiring an explicit advertising grant and reloading on withdrawal to stop provider code.
- [x] Check explicit advertising consent, analytics-only refusal, navigation, withdrawal reload, rejection and GPC in the browser; all 74 tests and build passed.
- [ ] Confirm real Social Bar ad display after publishing; the provider returned HTTP 200 with an empty script here.

## Advertising preferences
- [x] Add a permanent advertising preferences entry with saved consent status, an advertising-only switch and withdrawal without changing analytics.
- [x] Check saved choices, withdrawal and Social Bar/native/Google ad shutdown with controlled ads, mobile layout, original Cookie settings, and browser privacy signals. Share one page-refresh request across global ad providers.

## LCP improvement
- [x] Measure real visitor p75 by page; sitewide LCP is 4.65s across 68 readings, and no individual page yet has 30 LCP readings.
- [x] Compress the unchanged homepage artwork from 2,308,971 to 156,050 bytes and preload it in the homepage head only.
- [x] Verify WebP delivery, matching high-priority preload, unchanged desktop/mobile appearance and tool search; other pages do not preload the artwork. Build check passed.
- [ ] Publish and gather new visitor readings to measure the real LCP change; the current visitor baseline predates this optimization.

## Neon style preview draft
- [x] Apply restrained shared neon tokens and header polish without changing content or application rules.
- [x] Verify desktop/mobile rendering and existing main navigation in this draft.

## High-priority AdSense audit fixes (20 December 2026)
- [x] Correct JS/CSS minifiers and currency conversion, including stale/error states; 84 regression tests, controlled browser conversions and a live browser AED rate passed.
- [x] Correct Aadhaar fees/web-flow claims in all three affected guides, remove unsupported research claims, replace obsolete links on nine government pages, and align contact/form claims. IP India E-Services is confirmed in current official search results but blocks sandbox requests with 403; its three destination pages could not be opened directly here. Four other replacement destinations return 200.
- [x] Fix government assistant mobile overflow, Invoice/Voice-over first-load mismatches, up-front AI sign-in guidance and chat consent access; 24 mobile pages and desktop interaction checks passed.
- [x] Add practical guidance to Resume/PDF/Translator, identify 256 incomplete government entries as directories rather than verified application guides (noindex, not removed), and align ad-provider policy disclosures without disabling existing ads. Examples are explicitly illustrative. Advertising refusal/grant/withdrawal and GPC regression checks passed with controlled ads, not live creatives.
- [x] Check browser behaviour, tests, latest build and independent review (no actionable findings); save the changes in the project commit.
- [ ] Publishing and AdSense resubmission require the owner's action; approval is Google's decision. A full editorial rewrite of short blog posts and remaining directory entries is not included in this high-priority technical pass.

## Remaining editorial improvements (20 December 2026)
- [x] Rewrite 28 remaining short core articles with task-specific worked examples; remove invented studies, fixed timings, universal tax rules and unverified platform/payment claims. Keep published URLs and dates.
- [x] Add readable primary-source references and revision dates to revised articles.
- [x] Correct remaining principal government guides and add service-specific preparation examples; leave unverified directory entries clearly labelled and excluded from indexing.
- [x] Check all 30 revised core articles and 19 principal services at 1280px and 360px, directory labelling/noindex, 84 regression tests and the latest build. Live external application submissions and every linked department page were not tested.
- [ ] Publish revised content and request Google's AdSense review; approval cannot be guaranteed.
