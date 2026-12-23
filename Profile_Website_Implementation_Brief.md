# Profile Printing Press: Website Implementation Brief (Phase 1)

**Prepared by:** Divlynx · **Date:** 22 December 2026 · **Status:** Design approved, ready to build
**Target launch:** 1 January 2027 · **Client content deadline:** 27 December 2026

This brief is the single reference for building the site. It brings together the client's meetings, the final mood board, the approved typography and the wireframes on the design canvas (pages *Final mood board*, *Wireframes*, *PDF · Landing page*, *PDF · Inner pages*). Where this brief and the wireframes differ, follow the wireframes and flag the difference.

---

## 1. The client

- **Who:** Profile, a parent company in Islamabad and Rawalpindi, **established 1988**. The contacts are the owner and his son, Zaeem Habib.
- **Five divisions:**
  1. Printing & Publishing
  2. Facility Management
  3. Architecture & Interior Designing
  4. Corporate Merchandise & Giveaways
  5. Events & Activation
- **Clients:** corporate and development-sector organisations, with UNDP as the flagship example.
- **How they see themselves:**
  - a one-stop branding partner;
  - "We are here for the longer run";
  - a local solution with old-school craft and modern thinking.

## 2. What the website must do

1. **Generate leads.** This is the main goal. Every page leads to an enquiry by form, WhatsApp or phone.
2. **Present Profile as a parent company with five divisions**, like a parent brand with many products (they gave Unilever as the example).
3. **Build trust through storytelling:** 35+ years of history, case studies told as short stories, and real clients.
4. **Feel timeless and classic**, never trendy.

## 3. Scope

**In Phase 1 (development fee):**
- The full site: Home, 5 division pages, About, Gallery, Products, Case studies and Contact.
- Mobile-friendly layouts for every page.
- Lead capture: forms, WhatsApp, click-to-call and a map.
- An admin panel so the client can edit text, gallery, products and case studies.
- Basic SEO at launch (see section 10).
- Domain, hosting and SSL set up on the **client's own accounts**.

**Monthly retainer (from launch):**
- website management, updates and bug fixes;
- ongoing SEO;
- monthly reports;
- quarterly KPI reviews.

**Out of scope, quoted separately:**
- a CRM or lead management system (planned for Phase 2);
- online payments or e-commerce;
- a mobile app;
- social media management and ads;
- photo or video shoots;
- copywriting beyond the agreed content.

> Build with Phase 2 in mind. Store every lead with its division and source so it can feed a CRM later without rework.

---

## 4. Design direction (client-approved)

**Theme:** classic and timeless, with a corporate heritage feel. The site uses deep navy with a red signature, silver accents and paper-like light sections. It should look established and premium, as though it has been around since 1988.

**Client's explicit instructions from the meetings:**
- **Red is the signature colour.** It appears as a red line running through the whole site, linking the sections together. This line is the visual "thread".
- **The pipe and red line motif stays consistent** on every page. Examples are the "PROFILE | PRINT" division lockups and the red rules.
- **Checker design:** division tiles alternate dark and light in a chequerboard grid.
- **Depth and shadow:** cards have real elevation and layered shadows. No flat design.
- **Do not use Arial** anywhere, including fallbacks.
- **The logo goes on the home page**, prominently in the header.
- The **About page is text-heavy**: storytelling, history and people.
- **Case studies are told as stories**, with 30–90 second films (UNDP as the example).
- **Reference site:** the client's chosen reference site (VistaPrint), for the product catalogue pattern and clear categories.

---

## 5. Design tokens

### 5.1 Colours

| Token | Hex | Use |
|---|---|---|
| `--navy` | `#14243A` | Primary brand colour: header, hero, dark sections, headings on light |
| `--red` | `#B21F2D` | Signature: the red thread, primary buttons, eyebrows, active nav, markers |
| `--red-hover` | `#8C1823` | Hover for red links and buttons |
| `--charcoal` | `#25272A` | Body text on light backgrounds |
| `--steel` | `#858A90` | Secondary text, captions, metadata |
| `--soft-white` | `#F5F5F2` | Page background |
| `--silver` | `#C0C0C0` | Hairlines, the seal, the silver rule under the header |
| `--muted` | `#4F535A` | Paragraph text in cards |
| `--line` | `#D3D4D6` | Borders and dividers on light |
| `--text-on-dark` | `#C9CED6` | Body text on navy |
| `--navy-card` | `#1B2C44` | Form panels and inputs on navy |
| `--navy-border` | `#2E4260` / `#3A4B64` | Borders on navy |

**Ratio:** about 60% soft white and paper, 30% navy, 10% red and silver. Red is the accent. Never fill large areas with it.

### 5.2 Gradients, textures and shadows

```css
:root {
  --navy-gradient: radial-gradient(1200px 700px at 78% 18%, #22385A 0%, #14243A 52%, #0C1726 100%);
  --paper: radial-gradient(rgba(20,36,58,0.035) 1px, transparent 1.3px) 0 0 / 5px 5px,
           linear-gradient(180deg, #F8F8F5 0%, #EFEEE9 100%);
  --dark-card: linear-gradient(160deg, #1D3150 0%, #12213A 100%);
  --metal: linear-gradient(135deg, #8E9196 0%, #E9EAEC 28%, #A8ABB0 52%, #F2F3F4 72%, #9A9DA2 100%);
  --card-shadow: 0 1px 0 rgba(255,255,255,0.7) inset, 0 2px 4px rgba(12,23,38,0.06), 0 22px 44px rgba(12,23,38,0.14);
}
```

- **Hero and dark sections:** `--navy-gradient`.
- **Light sections:** `--paper`, a faint dotted texture on warm white.
- **Footer:** fine vertical pinstripe, `repeating-linear-gradient(90deg, #0E1929 0 3px, #101C2E 3px 6px)`.
- **Cards:** `--card-shadow`. On hover, lift by 4–6px and deepen the shadow.
- **Framed cards:** a 1px border plus an inner outline 8–10px inside (`outline-offset: -10px`). This gives the classic "engraved frame" look and is used on division tiles and CTA panels.

### 5.3 Typography (client chose Option 1, "Book classic")

| Role | Font | Size (desktop) | Weight |
|---|---|---|---|
| Heading 1 (heroes) | Libre Baskerville | 54px, line-height 1.15 | 700 |
| Heading 2 (sections) | Libre Baskerville | 40px | 700 |
| Heading 3 (cards) | Libre Baskerville | 24px (tile titles 23px) | 700 |
| Body | Source Sans 3 | 17px, line-height 1.6 | 400 |
| Labels, eyebrows, nav, buttons | Source Sans 3 | 13px, uppercase, letter-spacing 0.14–0.22em | 600 |
| Big numbers (stats) | Libre Baskerville | 48px | 600 |

- Load both fonts from Google Fonts: Libre Baskerville 400, 400 italic and 700; Source Sans 3 at 400, 500, 600 and 700. Use `font-display: swap`.
- **Fallbacks:**
  - serif: `Baskerville, Georgia, serif`;
  - sans: `'Source Sans Pro', 'Segoe UI', sans-serif`.

  **No Arial or Helvetica.**
- On mobile, scale H1 to about 34–36px and H2 to about 28px.

---

## 6. Signature design elements

1. **The red thread.** A 2px vertical red line runs down the left edge of every page, from under the header to the footer, and fades out at the bottom. On desktop it sits about 25px from the left edge. On scroll it **draws in** progressively.
2. **Roman-numeral section markers.** Each major section has a small white circle on the red line, with a red border and the section's numeral (I, II, III…) in Libre Baskerville. They mark progress down the page like chapters.
3. **Header rules.** Under the navy header sits a **3px red bar**, then a **1px silver line**.
4. **Ornament divider.** Under section headings: a thin line, a small rotated red diamond, and a thin line, with the lines fading at the ends.
5. **Eyebrows.** Small red uppercase labels above each H2, such as "ONE PARENT COMPANY" or "CASE STUDIES". On navy they're light grey.
6. **The 1988 seal.** A circular silver-rimmed (metal gradient) navy badge reading "EST. · 1988 · ISLAMABAD". It's used in the hero, the About page and the identity system.
7. **Division lockups.** "PROFILE" in Libre Baskerville bold, a 2px red vertical pipe, then the division code in Source Sans 3 semibold with wide spacing: **PROFILE | PRINT**, **PROFILE | FACILITIES**, **PROFILE | SPACES**, **PROFILE | MERCH**, **PROFILE | EVENTS**.
8. **Division textures.** Each division has its own subtle background pattern. It's used on its tile and its page hero, about 10% opacity on dark and 5–7% on light:

| Division | Code | Pattern |
|---|---|---|
| Printing & Publishing | PRINT | Halftone dots (9px grid) plus crop marks |
| Facility Management | FACILITIES | Plan grid like a building drawing (22px squares) |
| Architecture & Interior Designing | SPACES | Fine 45° drafting lines |
| Corporate Merchandise & Giveaways | MERCH | Embossed cross-weave |
| Events & Activation | EVENTS | Diagonal silver light beams |

### Motion (subtle, classic)

- A slow **silver light sweep** across the home hero.
- The **red thread draws in** as you scroll.
- **Cards lift slightly** on hover.
- Sections fade up gently on scroll.
- Keep all motion slow and refined. Respect `prefers-reduced-motion`.

---

## 7. Global components

### Header (every page)
- Navy background with a soft shadow; content max width about 1312px; padding 18px 64px.
- **Left:** the Profile logo, white version, about 132px wide, alt text "Profile, since 1988".
- **Centre nav:** **Home · About · Divisions · Gallery · Products · Contact**.
  - Labels are uppercase, 13px semibold, with 0.16em spacing, separated by thin 1px vertical pipes.
  - The active link is white with a **2px red underline**. Inactive links are `#C9CED6`.
  - Divisions opens a dropdown listing the five divisions.
- **Right:** an outlined "WhatsApp" button, then the red **GET A QUOTE** button.
- Under the header: the 3px red bar, then the 1px silver line.
- **Sticky on scroll.** On mobile it collapses to the logo, a WhatsApp icon and a menu button.

### Buttons
- **Primary (red):** red fill, white uppercase label, 0.14em spacing, square corners, darker red on hover.
- **Outline:** navy 1.5px border, navy text, for use on light backgrounds.
- **Light:** for navy backgrounds, a white or silver outline with white text.
- Corners stay square or nearly square (0–2px), which suits the classic feel. No pill buttons.

### Floating WhatsApp button
- **Home page only.** It's a navy pill with a silver border and a WhatsApp icon plus label, fixed at bottom right.
- It must not cover cards. That's why it was removed from the Gallery and Products pages.

### Footer
- **Top band:** a framed CTA panel reading "Let's work together", with **GET IN TOUCH** (red) and **WHATSAPP** (light) buttons.
- **Columns:**
  1. Logo, the line "One parent company, five specialist divisions. Here for the longer run, since 1988.", and social icons (Facebook, Instagram, LinkedIn, YouTube).
  2. **Divisions:** all five.
  3. **Company:** About Profile, Case studies, Gallery, Products, Careers.
  4. **Contact:** address, phone, email, WhatsApp us, Get a quote.
- **Bottom row:** "© 1988–2027 Profile. All rights reserved." on the left and "Website by Divlynx" on the right.
- The footer has a 3px red line at the top and the pinstripe navy background.

### Lead form (reused on Home, division pages and Contact)
- A navy gradient section in two columns.
- **Left column:**
  - eyebrow "START A PROJECT";
  - heading "Tell us what you need";
  - the line "Our team will call you back within one working day";
  - WhatsApp and phone numbers, plus the studio address.
- **Right column:** a raised navy-card panel containing:
  - division **chips** for choosing what they need (multi-select);
  - **Full name** and **Phone / WhatsApp** (placeholder `03XX XXXXXXX`);
  - **Company**;
  - **Tell us briefly** (placeholder "Quantity, deadline, location…");
  - a red **REQUEST A CALLBACK** button.
- On a division page, that division's chip is pre-selected.

---

## 8. Sitemap

```
Home (parent company)
├── About (Our story)
├── Divisions
│   ├── Printing & Publishing
│   ├── Facility Management
│   ├── Architecture & Interior Designing
│   ├── Corporate Merchandise & Giveaways
│   └── Events & Activation
├── Gallery (filterable by division)
│   └── Case study pages (e.g. UNDP)
├── Products (catalogue by division, with a price request on every product)
└── Contact / Get a quote
```

Suggested URLs: `/`, `/about`, `/divisions/printing-publishing`, `/divisions/facility-management`, `/divisions/architecture-interiors`, `/divisions/corporate-merchandise`, `/divisions/events-activation`, `/gallery`, `/case-studies/[slug]`, `/products`, `/products/[category]`, `/contact`.

---

## 9. Page by page

### 9.1 Home (parent company)

| # | Section | Content |
|---|---|---|
| I | **Hero** (navy gradient, silver light sweep) | Eyebrow "SINCE 1988 · ISLAMABAD AND RAWALPINDI". H1: **"One trusted name behind your brand."** Subtext: "Printing, facility management, architecture and interiors, corporate merchandise and events: five specialist divisions from one parent company." Buttons: **GET A FREE CONSULTATION** (red) and **WATCH OUR STORY · 60 SEC** (light). Right side: the **brand story film** (30–90 sec: the press, the people, the work) with a play button, plus the 1988 seal. |
| II | **Five divisions** (paper background) | Eyebrow "ONE PARENT COMPANY". H2: "Five divisions. One trusted name." Sub: "Like a parent brand with many products, each Profile division has its own identity, team and expertise, all backed by 35+ years of trust." **Checker grid** of 5 framed tiles alternating dark and light. Each tile has its number (01–05), lockup, division texture, name, one-line description and "EXPLORE →". The sixth cell is a CTA tile: "NOT SURE WHERE TO START? Talk to one team. We'll bring in the right division. BOOK A FREE CONSULTATION →" |
| III | **Reason to believe: numbers** | H2: "Built on decades of delivery." Three stats: **1988** "Serving Islamabad and Rawalpindi since"; **[X,000+]** "Projects delivered"; **[XX+]** "Corporate and development-sector clients". Below: a client logo strip, then a testimonial with a large red quote mark. |
| IV | **Case studies** | Eyebrow "CASE STUDIES". H2: "Stories, not just services". Sub: "Each project told as a short story: the challenge, what we did and the result." One featured case ("FEATURED · PRINTING AND EVENTS — UNDP: [Project title]") with a 60-second film and "READ THE STORY →", plus 2 smaller cases (Interiors, Events). Button: **SEE ALL OUR WORK** (outline). |
| V | **Our story** | H2: "Since 1988, in four chapters". Sub: "From a single press in Islamabad to a parent company with five divisions." A short timeline teaser and **READ OUR FULL STORY**. |
| VI | **How we work** | H2: "Ease and convenience, end to end." Four steps:<br>1. Consult: "A free conversation to understand what you need and your budget."<br>2. Design: "Concepts and proofs from our in-house designers."<br>3. Deliver: "Printed, built or delivered by our own teams."<br>4. Support: "We stay with you after delivery, for the longer run." |
| VII | **Lead form** | The standard lead form with all five division chips. |
| — | Footer | Standard footer. |

The floating WhatsApp button appears on Home only.

### 9.2 Division page (template, built once and used five times)

The wireframe example is Printing & Publishing. Each division gets its own lockup, texture, hero copy, products and case study.

| # | Section | Content (Printing example) |
|---|---|---|
| — | Breadcrumb | Profile › Divisions › Printing & Publishing |
| I | **Hero** (navy plus the division texture) | Lockup **PROFILE \| PRINT**. H1: **"Print that represents you."** Buttons: **GET A PRINT QUOTE** (red) and **SEE PRINT WORK** (light). Right side: the press floor, as a photo or a 30-second loop. |
| II | **What we print** | H2: "Everything your brand needs on paper". A checker grid of product categories, each with a photo, name, examples and **REQUEST A PRICE →**:<br>• Business cards and stationery (letterheads, envelopes, notebooks)<br>• Brochures and catalogues (company profiles, menus, flyers)<br>• Books and publishing (reports, magazines, annual reports)<br>• Signage and panaflex (shop signs, banners, standees)<br>• Packaging (boxes, bags, labels)<br>• Large format and display (exhibition panels, backdrops) |
| III | **Case study** | "UNDP: [Project title]", with a short story and a 60-second film. |
| IV | **Process / consultation** | **BOOK A FREE CONSULTATION** |
| V | **Lead form** | This division's chip is pre-selected. Copy: "Tell us the product, quantity and deadline. Upload your file if you have one." Includes a **file upload** field. |
| VI | **More from Profile** | "Other divisions": tiles for the other four. |

**Hero lines for the other divisions:** the client still needs to write or approve these. Follow the same pattern: a short, confident H1 of 3–6 words, plus one line of subtext.

### 9.3 About (our story, text-heavy)

| # | Section | Content |
|---|---|---|
| I | **Hero** | Eyebrow "WHO WE ARE". H1: **"Consultancy, design and delivery, since 1988."** |
| II | **Our story** | H2: "From one press to five divisions". Long-form storytelling text beside a founder portrait or a 1988 archive photo (4:5). |
| III | **Our journey: timeline** | "Since 1988", in five chapters:<br>• 1988: Profile opens its first press<br>• Design and publishing added<br>• Architecture and interiors division<br>• Facility management, merchandise and events<br>• Today: one parent company, five divisions, "A one-stop partner for the brands and institutions of Islamabad."<br>The client must confirm the years for each chapter. |
| IV | **What we stand for** | H2: "How we work with every client". Four values:<br>• Consultancy first: "We listen and advise before we design or quote."<br>• Craft: "Old-school craft, checked twice."<br>• Modern thinking: "Modern thinking on every brief, big or small."<br>• Longer run: "Relationships that last decades, not one job." |
| V | **People / team** | Leadership and team photos (optional, if the client provides them). |
| VI | **CTA** | **WORK WITH US** and **MEET THE DIVISIONS** |

### 9.4 Case study page (storytelling)

| # | Section | Content |
|---|---|---|
| I | **Hero** | Eyebrow "CASE STUDY · PRINTING AND EVENTS". H1: "UNDP: [Project title]". A 21:9 film block: "The story in 60–90 seconds: client, challenge, work, result." |
| II | **The story** | Three short blocks: **The challenge · What we did · The result** (H3, 28px). |
| III | **By the numbers** | Result stats, e.g. "[X] items printed and delivered". |
| IV | **Client quote** | A large red quote mark with the testimonial. |
| V | **Gallery** | "Behind the work": a mixed grid of 1:1 and 4:3 photos. |
| VI | **CTA** | "Planning something similar? Tell us about your project and we will share how we would approach it." |

The film carries the story in under 90 seconds, and the text below backs it up for readers. Case studies are entered through the CMS.

### 9.5 Gallery

- **Hero:** eyebrow "GALLERY · OUR WORK". H1: **"Thirty-five years of work, in one place."**
- **Filter bar:** All · Print · Facilities · Spaces · Merch · Events. Filtering happens client-side, with no page reload.
- **Grid:** a CSS grid of project photos. **Use grid, not CSS columns.** Columns broke during PDF export and give an unpredictable order. Each card shows the photo, project name, division tag and client.
- Each item opens its project or case study page. **LOAD MORE WORK** (outline) appears at the bottom.
- **CTA at the end:** "Tell us about your project and we will show you similar work we have done."
- No floating WhatsApp button on this page.

### 9.6 Products (catalogue, following the client's reference site)

- **Hero:** eyebrow "PRODUCTS". H1: **"Order what your brand needs."**
- **Category tabs or sidebar by division.** Print categories: Business cards, Brochures, Books and reports, Signage and panaflex, and so on.
- **Product cards** (4:3 photo, name, short spec, **REQUEST A PRICE**):
  - Standard business cards;
  - Premium business cards (Spot UV, foil or emboss);
  - Letterhead set (letterheads, envelopes, compliment slips);
  - Corporate brochure;
  - Company profile book (hardbound or perfect-bound);
  - Presentation folder (with pocket and card slot).
- **Price request** opens a short form pre-filled with the product. The fields are name, phone or WhatsApp, quantity, size, paper, finish, budget and an optional file upload. Every request becomes a lead.
- **No online payment in Phase 1.** It can be added later as a separate quote.
- No floating WhatsApp button on this page.

### 9.7 Contact / Get a quote

- **Hero:** eyebrow "CONTACT · GET A QUOTE". H1: **"Whatever you need done, start here."**
- **A two-step quote form:**
  - **Step 1:** choose a division (chips) and what you need. Details placeholder: "Size, paper, finish, budget…". Then **CONTINUE →**.
  - **Step 2:**
    - name, phone or WhatsApp, email, company;
    - "How did you hear about us?" (Google, Instagram, a referral…);
    - submit.
- **Direct options:** WhatsApp, call and email as large tap targets.
- **Google Map** of the studio location, with the address and opening hours.
- Every enquiry is tagged with its **division** and **source** (form, WhatsApp, call).

### 9.8 Mobile

- Designed for widths from 390px up. The wireframe pages *Mobile home* and *Mobile division page* show the layouts.
- The header collapses to the logo, a WhatsApp icon and a menu button. The menu is a full-screen navy overlay with red active states.
- The red thread moves closer to the edge, about 12px. Roman markers shrink.
- The division checker grid becomes a single column, still alternating dark and light.
- Division chips scroll sideways: Print, Facilities, Spaces, Merch, Events.
- A sticky bottom bar on mobile: **Call · WhatsApp · Get a quote**.
- Forms are full width with large inputs (at least 48px tall) and a numeric keypad for phone fields.

---

## 10. Lead capture and tracking

**Every enquiry, from a form or a price request, must:**
1. be saved in the database with these fields:
   - name, phone, email, company;
   - **division(s)**, product (if any), message, file;
   - **source page**, **source type** (form, price request, WhatsApp click, call click);
   - UTM parameters;
   - timestamp;
2. send an **email notification** to the client (address to be confirmed);
3. send a **WhatsApp notification** to the client's number. Use the WhatsApp Business API or a forwarding service, whichever we choose, and confirm it with the client;
4. show a thank-you state: "Thank you. Our team will call you back within one working day."

**Also:**
- Track WhatsApp and call button clicks as events in GA4.
- Admin panel: a **Leads** list with filters by division and date, plus CSV export. This is enough for Phase 1, and the Phase 2 CRM will build on it.
- Spam protection: honeypot plus rate limiting, or Cloudflare Turnstile or reCAPTCHA v3.
- WhatsApp links use `https://wa.me/92XXXXXXXXXX?text=` with a message pre-filled per page, e.g. "Hi Profile, I'd like a quote for printing."

---

## 11. Basic SEO at launch

- A unique `<title>` and meta description on every page. Pattern: "Printing & Publishing in Islamabad | Profile, since 1988".
- One H1 per page and a clean H2/H3 order.
- Clean URLs (section 8), an XML sitemap, robots.txt and canonical tags.
- **Schema:**
  - `Organization` and `LocalBusiness` (name, address, phone, `foundingDate: 1988`, areas served: Islamabad and Rawalpindi);
  - `Service` for each division;
  - `BreadcrumbList`.
- **Google Search Console** and **GA4** set up; the sitemap submitted.
- **Google Business Profile** set up or optimised, using the same name, address and phone everywhere.
- Images: WebP or AVIF, lazy-loaded, descriptive alt text, filenames with keywords.
- Open Graph and Twitter cards with a branded share image.
- **Target keywords to start with:** printing press Islamabad, printing Rawalpindi, corporate printing Islamabad, facility management Islamabad, interior design Islamabad, corporate gifts Islamabad, event management Islamabad. Refine these during the retainer.
- **Performance target:** Lighthouse 90+ on mobile for Performance, SEO and Accessibility. LCP under 2.5s, so the hero film must not block load (see section 12).

---

## 12. Build notes

- **Stack:** the team's choice. It has to meet these requirements:
  - fast, SEO-friendly rendering (SSR or static);
  - an **admin panel** the client can use for pages' text, gallery items, products and categories, case studies and leads;
  - easy hosting on the client's account.

  Two good fits: Next.js with a headless CMS (e.g. Sanity, Strapi or Payload), or WordPress with a custom theme. Decide and record it here before building.
- **Content models:** Division, Product (belongs to a division and category), Case study (client, division, film URL, story blocks, stats, quote, gallery), Gallery item (division tag, linked case study), Testimonial, Client logo, Lead.
- **Video:**
  - Host the films on YouTube or Vimeo, or self-host them compressed.
  - Show a poster image with a play button and load the player only when clicked.
  - The hero loop (if used) is muted, autoplays, has no sound, stays under about 2MB, and has a poster fallback.
- **Layout:**
  - Content max width 1312px; side padding 64px on desktop and 20–24px on mobile.
  - Section padding about 96px vertical on desktop and 56–64px on mobile.
- **Accessibility:**
  - colour contrast of AA or better;
  - visible focus states (a red or silver outline);
  - labels on all form fields;
  - alt text on every image;
  - keyboard-friendly menus and filters.
- **Print styles:** keep `print-color-adjust: exact` so navy sections print correctly.
- **Footer credit:** "Website by Divlynx", linking to divlynx.com.
- **Browsers:** the latest Chrome, Safari, Edge and Firefox; Android Chrome; iOS Safari.

---

## 13. Content needed from the client (due 27 December)

- [ ] Logo files: SVG or high-res PNG, white and full-colour versions
- [ ] Final address, phone, WhatsApp number, email, opening hours, Google Maps pin
- [ ] Company story and the years for each timeline chapter; founder or archive photo
- [ ] Text for each of the 5 divisions (what they do, key services); a hero photo for each
- [ ] Product list with categories, names, short specs and photos (Print at minimum for launch)
- [ ] Gallery photos tagged by division, with project and client names
- [ ] At least 1 case study (UNDP): the challenge, what was done, the result, numbers, photos; a film if available
- [ ] Real figures for the stats: projects delivered, number of clients
- [ ] Client logos they're allowed to show, plus 1–3 testimonials
- [ ] Brand story film (30–90 sec), if ready; otherwise launch with a photo and add the film later
- [ ] Social media links
- [ ] Domain and hosting access, or approval for us to buy them in their name
- [ ] Email address(es) and WhatsApp number to receive leads

> **If content is late:** launch on 1 January with what's available, using approved stock or placeholder photos where necessary. Add the rest during Month 1 of the retainer, as the MOU allows. Never launch with "[placeholder]" text visible.

---

## 14. Launch checklist

- [ ] All pages built, desktop and mobile checked against the wireframes
- [ ] All forms submit; the email and WhatsApp notifications arrive; leads appear in the admin panel
- [ ] WhatsApp and call links work on mobile
- [ ] SSL active, `www` and non-`www` redirecting to one version
- [ ] Meta tags, sitemap and schema in place; Search Console and GA4 connected; conversions tracked
- [ ] Google Business Profile linked to the site
- [ ] Lighthouse 90+ on mobile; images compressed
- [ ] Favicon and share image
- [ ] Backups and uptime monitoring switched on
- [ ] Client walked through the admin panel; logins handed over

---

## 15. Open items to confirm with the client

1. Hero H1 lines for the four other division pages.
2. Years for the About timeline.
3. Real stats and the client logos they're allowed to show.
4. The lead notification email and WhatsApp number.
5. Whether "Careers" in the footer needs a page in Phase 1 or should link to email.
6. Whether the brand film will be ready for launch.
