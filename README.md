# FFC-EX-theeverythingproject.org

Static GitHub Pages site for **The Everything Project** (theeverythingproject.org), migrated from
a live self-hosted WordPress (Divi) site as part of the Free For Charity WordPress-to-Pages
migration (Wave 1, epic
[FFC-Cloudflare-Automation#702](https://github.com/FreeForCharity/FFC-Cloudflare-Automation/issues/702)).

The Everything Project implements humanitarian aid, education, farming, and infrastructure
programs for vulnerable and at-risk people on the Isle Idjwi and around Lake Kivu in the
Democratic Republic of the Congo.

## Manage this site

The "Manage this site" link in the website footer points here. Anyone on the charity's team who
wants to change the website starts with this section.

### Site owners: the charity's staff and board

You decide what the site says. You do not need to know any code. You describe a change in plain
English to an AI assistant, check the preview, and approve it.

1. **Get access.** Create a free GitHub account with two-factor sign-in turned on, then ask FFC
   to add you to this repository. Then
   [accept the repository invitation](https://ffcadmin.org/site-owner/accept-invitation/).
2. **Set up your AI assistant once.** Follow
   [Edit your charity's website](https://ffcadmin.org/site-owner/). It covers the one-time AI assistant and GitHub
   setup. When it asks which repository to use, give it `FreeForCharity/FFC-EX-theeverythingproject.org`.
3. **Take the training.** [Site owner training](https://ffcadmin.org/site-owner/training/) covers making a first edit,
   previewing it and publishing it safely.
4. **Look up common changes.** The [common edits cookbook](https://ffcadmin.org/site-owner/common-edits/) shows how to update
   contact details, add an event, or swap a photo.

The optional FFC helper skills give your assistant FFC's rules and steps:

- Claude: <https://github.com/FreeForCharity/FFC-IN-Claude-Plugins>
- Gemini: <https://github.com/FreeForCharity/FFC-IN-Gemini-Gems/releases/download/latest/free-for-charity-helper.zip>

### Site managers: volunteers who make larger changes

You work in this repository directly, with an AI coding assistant or by hand.

- [Web developer training](https://ffcadmin.org/training/web-developer/)
- [Developer environment setup](https://ffcadmin.org/developer-environment-setup/), with separate guides for each AI coding
  tool
- [All FFC guides](https://ffcadmin.org/guides/)

### Getting help

The help section of [Edit your charity's website](https://ffcadmin.org/site-owner/) explains how to reach FFC,
including by text message. Please don't post personal details in GitHub issues; this repository
is public.

## What this is

- Built on the [FFC Footer-Only Template](https://github.com/FreeForCharity/FFC-IN-Footer_Only_Template)
  scaffold (Next.js 16, static export, `pnpm`).
- Content captured from the live WordPress site (`705. Website - Capture WordPress Site`,
  REST API + rendered-HTML scrape — the site uses the Divi page builder, so the rendered scrape
  was required) and converted into real `src/app` routes: `/`, `/donation`, `/volunteer`,
  `/contact-us`, `/gallery`, `/crayon-drive-photo-album`.
- **Fully localized assets**: the logo, hero images, and all 36 project-gallery/Crayon-Drive
  photos are served from this repository (`public/images/theeverythingproject/`) — no external
  asset hosts.
- **Forms replaced**: the site's Forminator contact/volunteer forms and its Forminator donation form
  (a PayPal payment field) have no backend once static. The Contact and Volunteer pages use
  `mailto:` links instead; the Donation page explains that online giving isn't available yet and
  links to email.
- **Dropped (dormant/placeholder content)**: the four GiveWP dynamic pages (`donor-dashboard`,
  `donation-history`, `donation-confirmation`, `donation-failed`) rendered nothing but an unfilled
  shortcode and are meaningless without a live donation backend; the `hello-world` post is
  WordPress's default, unedited sample post. Neither is present in this site.
- **FFC standard footer** (see below).

## Footer standard: EIN and 501(c)(3) status

The live source site's own footer publishes the EIN `85-4043819`, and ProPublica confirms it as
a 501(c)(3) (Everything Project, Stratham NH, ruling 2022-01). The footer therefore shows the EIN
and the "a US 501c3 Non Profit" clause (`ein` and `taxStatusLabel` in `src/lib/site.config.ts`).

No Candid/GuideStar profile has been provided, so both GuideStar URLs are empty and `guidestar`
is listed in `siteConfig.pending`: the footer shows "Awaiting information from the charity"
instead of a seal. Fill in the URLs and remove the entry once the charity supplies its profile.

## Deployment

Deployed to the **default GitHub Pages URL**
(https://freeforcharity.github.io/FFC-EX-theeverythingproject.org/) — no custom domain, no DNS
changes. Cutover is separately gated.

- `CI - Build and Test` (`ci.yml`) — format, lint, unit tests, build, and sharded Playwright E2E
  on every PR/push.
- `Deploy to GitHub Pages` (`deploy.yml`) runs after CI succeeds on `main`.
- `Lighthouse CI` (`lighthouse.yml`) audits the deployed site under the repo subpath.
- `FFC Drift Check` (`drift-check.yml`) enforces the footer-only template's best-practice rules
  (kebab-case routes, `assetPath()` usage, security.txt/CSP sync, the shared SiteConfig contract).

## Development

```bash
pnpm install
pnpm run dev
```

Pre-commit checklist (see `CLAUDE.md`):

```bash
pnpm run format
pnpm run lint
pnpm test
pnpm run build
pnpm run test:e2e
```

---

Supported by [Free For Charity](https://freeforcharity.org).
