# Design System: CK Immobilier SARL

## 1. Visual Theme & Atmosphere
Airbnb's grammar applied to a Cameroonian real-estate agency: white page, neutral greys, rounded photo-first cards, a pill search bar, a category bar of soft 3D icons and a sticky contact card. CK's own cobalt blue replaces Airbnb's pink as the single accent. The proof that matters to the diaspora (land title checked at the land registry before any sale) appears wherever Airbnb would show its guarantee.
- Density 5, variance 3 (familiar marketplace patterns on purpose), motion 3 ("Corporate" personality: 200–400 ms, `cubic-bezier(0.2, 0, 0, 1)`, no overshoot).

## 2. Color Palette & Roles
- **White** `#FFFFFF` page · **Mist** `#F7F7F7` footer and soft sections · **Line** `#DDDDDD` borders and dividers
- **Ink** `#222222` text, active category underline · **Muted** `#6A6A6A` secondary text
- **Cobalt** `#1747B5` (hover `#123A94`) the only accent: search button, saved heart, primary buttons, land-title badge icon · **Cobalt tint** `#E8EEFB` badges and step numbers
- **WhatsApp** `#1FAF5A` only on WhatsApp actions
- Banned: gradients, glows, glassmorphism, cream/beige, gold, dark sections in the middle of the light page.

## 3. Typography Rules
- **Figtree** (closest open font to Airbnb Cereal), one family on purpose: hierarchy by weight and size. Base 16px / 1.5.
- Home H1 2.1–3rem bold, page H1 24–26px semibold, section H2 22px semibold, card lines 15px (location semibold, others muted), labels 12px semibold.
- Prices in tabular figures, `FCFA` then the unit ("par mois", "par nuit"); sale prices add the euro equivalent (fixed peg 1 € = 655,957 FCFA).
- The impeccable detector flags "single font": accepted, the Airbnb brief wins.

## 4. Component Stylings
- **Header:** white, 72px, sticky, bottom hairline; logo, nav, phone, FR/EN, cobalt WhatsApp button.
- **Search pill:** `max-w-[850px]`, full radius, border `#DDD` + soft shadow; segments Où · Projet · Budget (12px label, 14px value, hover fill `#F7F7F7`), 48px round cobalt search button. Stacks vertically on mobile.
- **Category bar:** 10 categories mapped to real filters (category, type or city), 36px soft-3D icons generated with Codex (`src/assets/icons/cat-*.webp`), 12px labels, 2px ink underline when active, horizontal scroll with an arrow.
- **Listing card:** photo 20:19, radius 12px, swipeable photo carousel (max 5) with dots and hover arrows, heart (favourites stored in this browser), "Titre foncier contrôlé" pill on sale listings only. Text: location (semibold) + status, title, specs, price. No ratings, no reviews.
- **Property page:** title with Share / Save, 5-photo mosaic `2fr 1fr 1fr` 460px (carousel on mobile), left column of blocks separated by hairlines (summary, "Géré par Colbert Kouatcho", real highlights, description, facts, features, map), right sticky contact card 380px.
- **Footer:** `#F7F7F7`, columns (brand + WhatsApp, navigation, contact, offices), legal bar.

## 5. Layout Principles
- Max width 1280px (property page 1180px), 16/24/32px gutters.
- Home: centred headline + search pill, sticky category bar, listing grid 1/2/3 columns, land-title section with the 3 real steps and the team photo, host card.
- Catalogue: category bar, filters, list + sticky map.

## 6. Content Voice
French first, concrete. Only real facts: no invented services (video viewings, financing, notaries), no numbers we cannot prove, no testimonials or ratings.
