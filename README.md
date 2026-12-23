# Profile: website (Phase 1)

Flagship site for Profile (est. 1988, Islamabad). React 19 + Vite + React Router 7, plain CSS.
Design follows `Profile_Website_Implementation_Brief.md` (tokens §5, signature elements §6).

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## Structure

```
src/
  data/            content (to move to the CMS): site, divisions, catalogue
  lib/             leads (capture + UTM), tracking (GA4-ready), contact links, hooks
  components/
    brand/         Logo (from client SVG), Lockup, Seal, Texture, Ornament, marks
    ui/            Button, Section (chapter markers), Reveal, FilmBlock, Plate, Seo, JsonLd
    layout/        Header, Footer, Layout (red thread, mobile bar, scroll, route progress)
    forms/         LeadForm, PriceRequest dialog, fields
    sections/      Division tiles, marquee, case cards, page hero, CTA panel
  pages/           Home, Division (template x5), About, Gallery, CaseStudy, Products, Contact
  styles/          tokens, base, components, layout, pages
```

## Leads

Every enquiry is built as a Lead record (division(s), product, source page, source type,
UTM, timestamp) in `src/lib/leads.js`. Set `VITE_LEADS_ENDPOINT` to POST leads (multipart,
`lead` JSON + optional `file`) to the backend. Without it, leads are logged and kept in
localStorage for development.

## Content still placeholder

Values marked `TODO` in `src/data/*` are stand-ins until the client's content arrives
(brief §13): phone/WhatsApp/email/address, stats, testimonial, timeline years, hero lines for
four divisions, product list, case studies, films and photos. Photo slots render as framed
"plates" and switch to real images when `src` is passed.
