<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep Shorts Agent generation in an authenticated server function using the existing AI gateway helper, then save through the caller's RLS-scoped database client; this avoids exposing keys and keeps each user's scripts private.
- Keep YouTube channel authorization separate from Google app sign-in: expose only the validated public Google web client ID from the server environment, then hold the short-lived read/upload token and video bytes in browser memory for direct YouTube uploads; app sign-in alone does not grant YouTube access.
- Record public visits through a server function that accepts no row fields while keeping direct database inserts closed to visitors; the public footer still needs an anonymous cumulative count.
- Encode short Creator Studio MP4 videos in the browser with WebCodecs via Mediabunny and fetch AI narration through an authenticated streaming route; this avoids server-side native renderers and keeps uploaded scene photos on the user's device.
- Generate Creator Studio scene imagery through an authenticated streaming image route and keep generated/user-selected image bytes in browser memory for MP4 export; this keeps gateway credentials private and avoids storing personal photos.
- Render free Shorts animations, recorded narration and timed captions locally with browser MediaRecorder, Canvas and Mediabunny; this avoids paid generation and keeps microphone recordings on the user's device.
- Publish Creator Studio MP4s with the existing browser-to-YouTube OAuth upload flow and retain the exported Blob only in memory; this reuses the video without regenerating AI assets or spending extra credits.
- Use Viral Hook Engine only for short form, and send text AI through authenticated, validated Responses streaming; this keeps long-form distinct and prevents blank output.
- Route chat, AI tools and text AI server functions through the shared AI helper with the server-only Gemini key as primary and Lovable only when Gemini is unconfigured; adapt Gemini SSE to the existing Responses events so clients stay unchanged.
- Render festival posters entirely in the browser with Canvas and keep uploaded shop images on-device; this avoids credit usage and protects customer photos.
- Keep Shop & Celebration poster forms in their own component and their typed square/story Canvas renderer in shop-posters.ts; this preserves existing festival/football behavior and uses the same renderer for previews and free PNGs.
- Poster checkout displays the owner's uploaded QR and UPI intent with manual WhatsApp receipt review; never unlock HD exports from client-side payment claims because static QR payment has no verified callback.
- Keep chat and AI-tool system instructions in a server-only preset registry; accept only validated preset IDs, language/service choices and non-privileged task content, and send earlier chat turns as a quoted user-role transcript, so callers cannot replace app rules or forge assistant replies.
- Give each WorkNotifications effect its own unique realtime channel name and remove that channel on cleanup; simultaneous header instances and remounts must not reuse an already-subscribed channel.
- Route loaders return only serialisable values (e.g. a slug) and look up catalog entries with icon components in head()/component; returning objects with functions makes SSR fail with a Seroval 500.
- Read tracking permission only through src/lib/consent.ts (Google Consent Mode v2 + GPC), with its defaults script first in the root head; one banner controls analytics and advertising separately.
- Plan checkout saves UPI UTR submissions to plan_payments as pending; triggers set the amount from the plan and activate user_plans only when an admin marks the payment received, because a typed UTR is unverified and clients never write user_plans.
- Keep plan prices in src/lib/plans.ts and render pricing/homepage tiers from it so prices never drift between pages.
- Require a different admin to review a payer-admin's plan payment in RLS and the review trigger; the UI must report success only when a payment row actually changed.
- Prerender every same-for-everyone public page (list built in prerender-pages.ts from the sitemap, blog posts, tools and gov forms) and keep router trailingSlash "preserve"; prerendering cuts first-load time and the default trailing-slash redirect loops during prerender. Never read browser storage during render on these pages.
- Keep /tools/$slug pages noindex and out of the sitemap until each has its own substantial guide text; their shared template FAQs read as thin content to AdSense and Search reviews.

- Test database rules (RLS, triggers) by replaying every migration into in-memory PGlite via src/test/migrated-db.ts and acting as users with asUser; the sandbox database role cannot impersonate signed-in users and tests must never write to the live database.

- Share sample-inspired poster artwork through poster-styles.ts and controls through PosterStyleControls across all modes; keep original renderers and local-only photo processing so previews and downloads match without paid AI.

- Keep sitemap, robots, canonical, Open Graph and structured-data origins aligned with the primary public domain; preserve route eligibility and omit lastmod without a page-specific content timestamp.
- Install xlsx from the official versioned SheetJS CDN tarball, not the stale npm release; verify the tarball package version because registry dependency scans skip URL dependencies.
- Keep phone installability manifest-only with same-origin root id/start_url/scope and shared header install guidance; no app-shell service worker or offline caching without an explicit offline request, to prevent stale previews.

- Scope futuristic homepage styling under .home-future in styles.css; this prevents the sample-inspired palette and header treatment from changing other routes.

- Keep homepage space artwork as a high-priority CDN image behind real controls, with featured links pointing to existing tools; this preserves interaction and avoids embedding a screenshot as the page.

- Keep neon styling in shared CSS tokens/utilities; preserve feature behavior.
