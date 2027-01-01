# CMS integration report
Pass 2 fingerprint: 92c90d5d1e96

Nick Kelly Fitness (Next.js 16.5.1 App Router, React 19, Tailwind v4, plain JS) integrated with dynamic-cms (framework at
`main` d56e1bd and later: R1–R37). Backend: the CMS (`api`) is mounted inside the project's own Django at `/cms/api/` (F9),
on the project's own `auth.User` (CMS-060); AI access (`mcp_access`, `mcp_server`, `site_eyes`) is installed and off until the
owner switches it on. Verified with `frontend-kit/acceptance/run-gates.mjs` on the production build:

```
✔ PASS 1 GREEN — fingerprint 12f269c9a63b
✔ PASS 2 GREEN — fingerprint 92c90d5d1e96
```

Pass 2 gates: kit-verbatim green (98 kit files, 2 gate scripts) · dependencies green · check-inline green · check-sections green ·
production-build green (build r-Dj9puvY0lKeuk3Ocqe3 served) · visual green (63/63) · acceptance green (119/119) · inline-coverage
green (63/63 pages, 96% of visible text) · tracking-edge green (88/88) · verify-tracking green (23/23 conversions) · mcp-access green
(42/42) · seo-baseline green · site-audit green (63 pages, 0 failures).

### Rules
- [x] **R1** The kit is installed verbatim; only ADAPT files and the `cms.css` theme block changed — evidence: kit-verbatim green (98 kit files, 2 gate scripts); check-sections green (SECTION_REGISTRY matches the backend, 20 section types)
- [x] **R2** Every visible string, image and list is edited in place — evidence: check-inline green (65 CMS component files); inline-coverage 63/63 pages pass, 96% of visible text editable (lowest /book 85%); acceptance “click-and-type saved a draft”, “page has a visible top-level inline-editable text”
- [x] **R3** Every edit is a draft; only Publish goes live — evidence: acceptance “public data unchanged before publish”, “publish copies the draft live”, “discard drops the draft”, “a draft can be looked at before publishing”
- [x] **R4** Session cookie + CSRF only — evidence: check-inline; acceptance “session cookie is httpOnly; nothing token-like in web storage”, “sign out ends the server session”
- [x] **R5** The backend owns every AI prompt — evidence: check-inline (no prompt wording in src); acceptance “opening AI assist builds the prompt”, “prompt restates its rules at the end”, “AI assist: shared blocks …”
- [x] **R6** Every pasted AI reply goes through `ai/normalize` — evidence: acceptance “AI paste normalised”, “AI paste too long for its field”
- [x] **R7** The signed webhook refreshes caches — evidence: acceptance “visitor HTML updated (revalidate webhook)”
- [x] **R8** Visitors get zero CMS UI — evidence: acceptance “visitor: no admin bar, no editable spans”; AdminBar loaded through `<AdminBarGate />` (F4)
- [x] **R9** Defaults are the original copy; pages identical to the P0 baseline — evidence: visual green 63/63 (retaken pages listed below, each for a rule-required change)
- [x] **R10** No `dangerouslySetInnerHTML` for CMS text — evidence: check-inline green; grep over src outside the kit: 0
- [x] **R11** Images are uploaded, never typed — evidence: check-inline; inline-coverage (content images editable); acceptance “/admin/images renders”
- [x] **R12** No clarifying questions; defaults listed; nothing invented — evidence: “Defaults taken” and “Needs from the owner” below; seed writes no notification address, no tracking ID, no new claim
- [x] **R13** Only collections are buildable (online entries, articles) — evidence: acceptance “offered on /online-personal-training”, “no ＋ New on a page that is not a collection index”
- [x] **R14** New entries follow the template — evidence: acceptance “new entry follows the collection template exactly”; a blank published entry renders (fixed the per-slug scene fallback)
- [x] **R15** Edit tools never cover the page — evidence: acceptance “block tools are never covered by the page”; `--cms-first-section-tools-top: 84px`
- [x] **R16** SEO panel and whole-page assist are the kit's — evidence: acceptance “SEO panel opens on Ask AI”, “every SEO check is listed”, “SEO: exactly one <h1>”
- [x] **R17** Admin themed via `--cms-*` at ≥4.5:1 — evidence: acceptance “admin panels meet WCAG AA contrast” (accent #0069c9, 5.4:1)
- [x] **R18** Typing never loses focus — evidence: check-inline; acceptance “typing keeps focus: inline field inside a list”, “typing keeps focus: All fields panel input”, “the field is never re-created while typing”
- [x] **R19** The site's server sends `X-CMS-Frontend` — evidence: check-inline (no secret in browser code); acceptance “nothing token-like in web storage”, no 429s
- [x] **R20** Responsive at 390–1920px — evidence: acceptance “responsive: no horizontal scroll at 390px”, “responsive: panels fit a phone screen”; site-audit responsive checks green
- [x] **R21** Every page passes the site audit — evidence: site-audit “63 pages, 0 failure(s)” (.gates/pass-2-site-audit.json)
- [x] **R22** No launch blocker except owner data; no high/critical advisory — evidence: dependencies green (0 vulnerabilities); launch check blockers: only `lead-email` (needs the owner's address, listed below)
- [x] **R23** Blocks, items and sections can be hidden — evidence: check-inline (hidden guard in every `useCms` component); acceptance “a hidden block is not in the visitor's HTML”, “a hidden list item is not shown to visitors”, “a hidden section is not in the visitor's HTML”
- [x] **R24** Forms use `submitForm()` — evidence: check-inline; acceptance “emailed via FormSubmit to the Settings address”, “the submission is also in the CMS inbox”; enquiry and call-back forms, follow-up via `followUpForm`
- [x] **R25** Tracking configured in Site tools; events via `track()` — evidence: check-inline; acceptance “the GTM container from Settings is loaded”, “data layer variables are pushed before GTM”; grep for gtag/fbq/GTM- in site code: 0
- [x] **R26** No invented claims — evidence: site-audit green (claims listed as warnings for the owner: the 40+/50+ labels); every claim is the owner's own published one and is listed under “Needs from the owner”
- [x] **R27** Contact details from Settings only — evidence: check-inline (no hard-coded tel:/mailto:); site-audit contact checks; Settings contact = email only
- [x] **R28** Real offerings, complete pages, own categories — evidence: site-audit “categories: articles use the site's own category list”; online entries ≥600 words; 10 in-person service pages + 3 online entries
- [x] **R29** One primary CTA, keyword H1s — evidence: site-audit green (headings, contact page); CTA “Book a free consultation” site-wide; keyword-led H1s on 11 pages
- [x] **R30** Edit mode never changes the page — evidence: check-inline; acceptance “edit tools take no layout space”, “the admin bar is one line”, “opens fully on screen with every action clickable”
- [x] **R31** Complete plan, checked — evidence: acceptance “tracking: blocks carry their marker”, “tracking: the server matched the plan's lead conversions”; tracking-edge “capture: no personal data in any event”; verify-tracking green (23/23, both lead forms tested); plan approved, 0 gaps, 10 in-person services added as intents
- [x] **R32** Consent first — evidence: check-inline (no visitor storage in site code); acceptance “consent: no marketing tag before the visitor chooses”, “consent: withdrawing deletes the stored profile”; tracking-edge “consent: Consent Mode default is denied”
- [x] **R33** Contacts privacy-safe — evidence: acceptance “contacts: contacts are admin-only”, “contacts: erase removes the contact”; tracking-edge “contacts: “Erase permanently” removes the person”; retention 24 months
- [x] **R34** Audited before and after; properly linked — evidence: seo-baseline green; site-audit “links: every page is linked in context, within 3 clicks, with descriptive anchors”; see “SEO audit” below
- [x] **R35** AI access — evidence: mcp-access green (42/42: sign-in, consent, draft → publish, approval, replay, disconnect, coverage); `manage.py mcp coverage`: 57 routes covered (5 partly), 370 left out with a reason, 0 undecided; `mcp apps`: ChatGPT ok, Claude ok, Claude Code ok; `mcp status`: worker running; project tools `list_enquiries`, `get_enquiry`, `update_enquiry` tested (`enquiries/tests_mcp.py`)
- [x] **R36** Journeys — evidence: tracking-edge “journeys: a visit's pages, reading time and clicks reach the journey store in order” (/ → /book, first page read 5s), “journeys: without analytics consent the visit is counted and nothing is stored on the device”, “journeys: a signed-in admin's browsing is not recorded”, “journeys: every lead form has a funnel that ends in its lead” (5 funnels), “journeys: every Journeys tab opens”; mcp-access green
- [x] **R37** The admin is part of the site — evidence: acceptance “admin look: the sign-in page uses the site's font, accent and brand” (Poppins, #0069C9 button, Nick Kelly logo on the dark hero background), “admin look: the dashboard uses the site's font”, “admin look: Journeys fits a laptop window (1440×900) without scrolling the page”, “admin look: every admin page fits a laptop window (1440×900); lists scroll inside their panels” (12 pages), “admin look: admin pages use the window's width (no empty side columns)”, “admin look: the funnel keeps a funnel shape (every band narrower than the one above)”, “admin look: the dashboard fits a phone (no sideways scrolling)”; theme block sets `--cms-font`, `--cms-canvas`, `--cms-login-bg`, `--cms-login-ink`; `lib/brand.js` sets `SITE_LOGO` / `SITE_LOGO_ON_DARK`

§0.3 field notes:
- F1 — shared blocks (header, footer, enquiry form, final CTA, steps, credentials, reviews) pass `shared: true`; acceptance “AI assist: shared blocks …” green.
- F2 — numbers through the kit's `NumberInput`; no coercing controlled inputs in site code.
- F3 — the CMS is a separate API origin (api.nickkellyfitness.com / localhost:8040), no Next proxy; panels load instantly.
- F4 — `<AdminBarGate />` in the layout; no static import of AdminBar/SeoEditPanel/SiteTools (grep: 0).
- F5 — Apply flows are the kit's (Page AI assist closes itself).
- F6 — no bare `unoptimized` (grep: 0); hero images `priority`; uploaded media via remotePatterns.
- F7 — the site promotes no app: no store links.
- F8 — every server read falls back to built-in copy; builds run with the CMS down; after a first deploy save Settings once.
- F9 — one backend: `api` mounted in the project's Django at `/cms/api/`, on its own `auth.User` (CMS-060).
- F10 — verified on production builds only (`next build` + `next start`), 0 “Error occurred prerendering”.
- F11 — tracking credentials key derived from the Django secret; no manual key.
- F12 — “Paste your tracking code” is the kit's (no IDs exist yet).
- F13 — `<PageSeo path>` on every route sets the SEO key.
- F14 — one request hook: the kit's `proxy.js`; next.config redirects/rewrites kept.

§11: none found — searched src outside the kit for gtag/fbq/dataLayer.push, dangerouslySetInnerHTML, localStorage/sessionStorage/document.cookie, hard-coded tel:/mailto:, “read more/click here/learn more”, fetch…submit / formsubmit.co, bare `unoptimized`, static admin imports, hard-coded GTM/GA4/pixel IDs: 0 hits each; check-inline 0 problems; every `useCms` component has the hidden guard; every form `data-cms-form`; no second analytics collector (Journeys is the kit's `lib/journey.js`).

### SEO audit
- before: 263 failures, 6 warnings (.gates/seo-baseline.json, 2027-01-01)
- after: 0 failures, 9 warnings (.gates/pass-2-site-audit.json)
- fixed: a unique primary keyword and a 120–160 character description for every page (seed); header/footer headings made styled text (one H1 order, no skipped levels); one H1 on /book; keyword-led H1s (R29); responsive defects (town 0px text, home at 1024px, text under 11px, West Dorset label); contact details from Settings; 600+ words on the online entries; the tracking plan
- internal links: 63 pages, 2441 links, 0 must-fix, 0 orphans, 8 optional suggestions; added: every article links its in-person offering and an online entry (“Coaching for this”), the online entries link guides, FAQs, contact, equipment and regions inline, generic “See how it works” links named with `aria-label`
- remaining warnings: the 40+/50+ claims, no Search Console verification, no analytics, lead e-mails go nowhere yet, DEBUG (local), 8 optional link suggestions

### Defaults taken
- Primary CTA wording “Book a free consultation” everywhere (classes keep “Register my interest” while not running).
- `seoDefaults.siteUrl` https://nickkellyfitness.com; consent region `uk_eu`; contacts retention 24 months; Journeys retention 13 months (steps 6).
- Primary keywords one per page (`scripts/seed-data/seo.json`); blog categories = the 6 existing topics; default social image = `public/brand/og.png`.
- Keyword-led H1s with the original line kept after the keyword; long-form copy for the online entries from what the site already says.
- The 10 in-person services added to the tracking plan as offerings (intents) with an “Engaged with …” conversion each.
- Retaken visual baselines, each for a rule-required change: /book (one H1), the 13 articles (offering links, R34), the 3 online entries (R28 copy, H1, CTA), /privacy and /cookies (consent and retention copy), /client-stories, /contact, /equipment and 8 service pages (keyword H1, R29), / and /online-personal-training (CTA wording).
- The site keeps Django's own users; the historic enquiries stay read-only in the Django admin and through the AI tools.
- Production first start: `backend/cms_initial.json` (loaded once by `manage.py cms_first_run` while the CMS is empty) sets Form
  notifications to info@nickkellyfitness.com, the address the previous site's lead route already sent every enquiry to, so leads
  keep arriving by e-mail; the owner can change it in Site tools → Settings → Form notifications.

### Needs from the owner
- **Lead notification address** (the only launch blocker locally, `lead-email`): production starts with info@nickkellyfitness.com (the previous site's recipient); confirm it or change it in Site tools → Settings → Form notifications, and save FormSubmit's alias after activation (LAUNCH_GUIDE.md §2).
- The canonical domain: nickkellyfitness.com or nickkellyfitness.co.uk (both run from one backend; editing happens on .com).
- Confirmation of every claim: Google 5.0 from 42 reviews, the 37 reviews and 4 testimonials, 23 years of coaching and 10 in Dubai, YMCA Level 3 and the credentials list, “qualified and insured”, all prices (partner prices marked “to be confirmed”), the 40+/50+ labels, opening hours.
- The privacy and cookie wording (marked “Draft for review”); the new H1 wording and the online long-form copy.
- Search Console and Bing verification codes; GA4/GTM/Meta IDs if wanted (LAUNCH_GUIDE.md §3–§5).
- Remaining launch warnings: search verification, analytics, DEBUG off in production.
- AI access: DNS and a certificate for mcp.nickkellyfitness.com, then `MCP_ENABLED=1` (deploy/README.md, “AI access”).
- Deployment is prepared, not applied: `deploy/scripts/bootstrap-vps.sh`, then a push (deploy/README.md, “The CMS: first release”). Owner steps: LAUNCH_GUIDE.md.
