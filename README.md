# Profile: website (Phase 1)

Flagship site for Profile (est. 1988, Islamabad). React 19 + Vite + React Router 7, plain CSS.
No UI framework and no 3D library: the studio models are drawn with a small WebGL scene of our own.
Design follows `Profile_Website_Implementation_Brief.md` (tokens §5, signature elements §6).

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
npm run lint
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: logo intro, hero reel with the division bar |
| `/divisions/:slug` | One template for all five divisions (below) |
| `/products`, `/products/:category` | Catalogue, with a price request on every product |
| `/gallery`, `/case-studies/:slug` | Work |
| `/blog`, `/blog/:slug` | Articles |
| `/about`, `/contact` | Company and contact |
| `/privacy`, `/terms`, `/cookies` | Legal |

### Divisions

Each division has its own hero and character on top of the shared template (`pages/Division.jsx`, `styles/divisions.css`):

- **Printing & Publishing** (`printing-publishing`): a press-pass intro. Ink rollers print the logo, which then flies into the header.
- **Corporate Merchandise** (`corporate-merchandise`): a "stamp" logo intro, pencil sketches of branded goods in the hero (gift-shelf clusters) and in the page margins.
- **Architecture & Interiors** (`architecture-interiors`): an intro in three versions still to be chosen from (below), a pipework hero and the studio street.
- **Corporate Facility Management** (`corporate-facility-management`), **Events & Activation** (`events-activation`).

Each division's services show as category tiles that open the catalogue. "Book a free consultation", and any link to `#enquire`, open the division's enquiry form in a dialog.

The page intros play once per visit (per browser tab, kept in sessionStorage) and are skipped for visitors who prefer reduced motion.

## Studio street (3D models)

The architecture page walks along a street of four studio buildings as you scroll. Each one goes from a drawing, to the model rising out of it, to its windows lit at handover. The walk ends on the whole street.

- Models: `assets/*.glb` (Meadow Apartments, Sageworks Offices, Harborlight Hospital, Cloudline Tower), about 850 KB in all. They are listed in `src/data/divisions.js` (`street.models`) and mapped to files and scales in `src/components/sections/StudioStreet.jsx`.
- `src/lib/glb.js` reads the GLB files (geometry and colours only; collider meshes are skipped). `src/lib/streetScene.js` draws the scene in WebGL.
- **Lazy loading:** nothing loads with the page. The models, the reader and the scene script are fetched only when the section comes within 900px of the screen. In the build each model is its own hashed file in `dist/assets/`.
- Without WebGL, or if a model fails to load, a photo shows in place of the street.

To add a building: put the `.glb` in `assets/`, import it with `?url` in `StudioStreet.jsx`, add it to `MODELS`, and add a line to `street.models` in `divisions.js`.

## Architecture intro (to be chosen)

The architecture page now has an opening like the home, printing and merchandise pages: the division's trade is acted out, then the logo flies into the header. We made **three versions, and one of them needs to be chosen**. All three are in `src/components/sections/StudioIntro.jsx`, with their styles at the end of `src/styles/divisions.css`.

| Version | What happens | Preview |
| --- | --- | --- |
| **Crane** (current default) | A tower crane, drawn as a line drawing, runs its trolley in with the logo swinging from the hook, lowers it onto a red set-out mark, lets go, and the hook goes back up. | `/divisions/architecture-interiors?intro=crane` |
| **Drawing board** | Guide lines are ruled under a set square; grid circles, a "1988" dimension and a title block appear; the logo is drawn as an outline, then inked red. | `/divisions/architecture-interiors?intro=draft` |
| **Scaffolding** | Steel scaffolding goes up around a dashed outline of the logo, the red logo is built up from the ground behind it, then the scaffolding is struck piece by piece. | `/divisions/architecture-interiors?intro=scaffold` |

- **To compare:** run `npm run dev` and open the preview addresses above. With `?intro=` in the address the intro replays on every reload; without it, visitors see the default once per visit.
- **All three behave like the other intros:** they play on the hero's own drawing grid, run about 3.5 seconds, can be skipped with Escape, are skipped for reduced motion, and show the page without the intro if anything fails. The logo turns white as it lands in the navy header, and the hero's pipework draws itself in once the logo has landed.
- **The default** is set by `DEFAULT` near the top of `StudioIntro.jsx` (`'crane'`, `'draft'` or `'scaffold'`). It is the crane for now, while the three are reviewed.
- **Once one is chosen:** set it as `DEFAULT`, then remove the other two scenes from `StudioIntro.jsx` and their styles from `divisions.css`, and update this section.

## Structure

```
assets/            studio building models (.glb)
public/            favicon, logo, photos (images/), boot loader, _headers
src/
  data/            content (to move to the CMS): site, divisions, catalogue, blog, legal
  lib/             leads (capture + UTM), tracking (GA4-ready), consent, contact links,
                   images, intros, hooks, GLB reader, street scene
  components/
    brand/         Logo (from client SVG), Lockup, Seal, Texture, Ornament, marks
    ui/            Button, Section (chapter markers), Reveal, FilmBlock, Plate, Seo, JsonLd, Icon
    layout/        Header, Footer, Layout (red thread, mobile bar, scroll, route progress),
                   CookieBanner
    forms/         LeadForm, PriceRequest dialog, ConsultDialog, QuickEnquiry, fields
    sections/      division heroes, intros (LogoIntro, PressIntro, StudioIntro), StudioStreet, PipeWork,
                   merchandise sketches (SketchParts, MerchDoodles, MerchClusters),
                   CategoryTiles, HeroReel, ProductTile, shared blocks
  pages/           Home, Division (template x5), Products, Gallery, CaseStudy, Blog, BlogPost,
                   About, Contact, Legal, NotFound
  styles/          tokens, base, components, layout, pages, divisions, inner, blog
```

## Images

Every photo in `public/images/` ships in two widths: `name.webp` (1400px) and `name-sm.webp` (720px). Data files refer to photos by plain name only (`src/lib/images.js`). Credits are in `public/images/CREDITS.md`.

## Leads

Every enquiry is built as a Lead record (division(s), product, source page, source type,
UTM, timestamp) in `src/lib/leads.js`. Set `VITE_LEADS_ENDPOINT` to POST leads (multipart,
`lead` JSON + optional `file`) to the backend. Without it, leads are logged and kept in
localStorage for development.

## Privacy and security

- **Consent:** the site sets no advertising cookies. Analytics and the click log run only after the visitor accepts in the cookie banner (`src/lib/consent.js`).
- **Content Security Policy:** written into the built `index.html` by `vite.config.js` (production only, since the dev server needs inline scripts). The same policy, plus headers a meta tag cannot carry, is in `public/_headers` for hosts that read it. `VITE_LEADS_ENDPOINT`'s origin is added to `connect-src` automatically.
- **Boot loader:** `public/boot.js` shows a loader on the first visit, says when the connection is slow or offline, and reloads when it comes back.

## Content still placeholder

Values marked `TODO` or `DRAFT` in `src/data/*` are stand-ins until the client's content arrives
(brief §13): phone/WhatsApp/email/address, stats, testimonial, timeline years, hero lines for
four divisions, product list, case studies, films and photos. Photo slots render as framed
"plates" and switch to real images when `src` is passed. The studio street's "Healthcare spaces"
line is awaiting client confirmation.

## Authors

- **Abdullah Omer**: [@abdullahhhomer](https://github.com/abdullahhhomer), abdullahhhomer@gmail.com
