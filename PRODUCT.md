# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: Cameroonians of the diaspora (France, Belgium, Germany, Canada, USA…) who buy or rent property in Cameroon from abroad. They cannot visit easily, have heard land-fraud stories (double sales, fake land titles, sold land that belongs to someone else), and need to trust an agency before sending money. They browse on a phone or laptop, often in the evening European time, and continue the conversation on WhatsApp.
Secondary: families and professionals renting in Douala and Yaoundé; travellers stopping for a night at the CK guesthouses on the road to the West region.

## Product Purpose
Website of CK Immobilier SARL, a real-estate agency in Cameroon (Douala, Yaoundé, West region). It presents the properties the agency sells, rents and runs, and turns a visitor into a WhatsApp conversation or a viewing request. Success: a diaspora visitor trusts the agency enough to start a conversation about a specific property.

## Positioning
CK Immobilier checks the land title (titre foncier) at the land registry (conservation foncière) before putting any property on sale, and hands the documents over before any deposit. It also manages its own properties directly (Immeuble CK Golf, Auberges CK Bamena and Bangou). The verified land title is the claim a neighbouring agency cannot copy truthfully.

## Operating Context
- Land title, certificate of ownership, cadastre, conservation foncière, notary signature: the documents and offices the diaspora worries about.
- WhatsApp is the main channel (+237 678 38 68 75); phone +237 656 24 20 81; email contact@ck-immobilier.cm. Offices: Yaoundé (Carrefour Golf), Douala (Carrefour Bassong, Logpom), BP 15387 Douala.
- Viewings on site with the team; video viewings are possible to discuss but not a confirmed service (open decision).
- Prices in FCFA: sale total, rent per month, guesthouse per night.

## Capabilities and Constraints
- Static React/Vite site deployed on Vercel, no backend: the contact form composes a WhatsApp message.
- Catalogue of 6 properties in `src/data/properties.ts`: Immeuble CK Golf (sale 350 000 000 FCFA, Yaoundé), Duplex CK Golf (350 000 FCFA/month), two apartments in Logpom/Carrefour Bassong, Douala (200 000 FCFA/month), Auberge CK Bamena (10 000 FCFA/night, VIP 15 000), Auberge CK Bangou (5 000 FCFA/night).
- Bilingual FR (default) / EN. Mapbox map loaded on demand.
- Open decisions: video viewings, online booking for guesthouses, number of agents beyond the founder.

## Brand Commitments
- Name: CK Immobilier SARL. Logo: gold eagle-in-a-C "CK" emblem with wings (`src/assets/branding/bonlogo.png`, web version `logo-ck.webp`). Must be kept.
- Founder and manager: Colbert Kouatcho (real photo `colbert_kouatcho.webp`).
- Voice: French first, direct and concrete; no "excellence / prestige / exception / sérénité" slogans.
- The user rejects anything that looks AI-generated (cream + khaki + gold editorial, italic serif accents, numbered sections, stat strips).

## Evidence on Hand
- Real photos of every property (WhatsApp photos, `src/assets/properties/*`), real founder portrait, real photo of the team with a client in front of a building.
- Legal facts from the old site: MINHDU licence claim, offices, postal box, ethics charter.
- Absent and never to fabricate: testimonials, number of sales, client counts, press, partner notaries, response-time promises beyond "réponse sous 24 h".
- The Bamena guesthouse photos (facade, single room, VIP room) were extracted from its own flyer by Codex, overlays removed, content unchanged; the flyer itself is no longer shown. Replace them with on-site photos when available. Two flyers in `general/` belong to another agency and must never be shown.

## Product Principles
1. Proof before promise: show the documents and the process, not adjectives.
2. Every property leads to a WhatsApp conversation in one tap.
3. Distance is the problem to solve: everything a diaspora buyer would check in person must be visible online.
4. Only real properties, real photos, real prices.

## Accessibility & Inclusion
Mobile first (most visitors on phones, sometimes on slow connections in Cameroon): light pages, readable contrast, large tap targets, FR/EN.
