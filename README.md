# Lush Software Development

A premium dark, single-page website for Lush Software Development — a premium website and mobile application development studio in New Delhi.

## Stack

This project uses the existing Vite + React + TypeScript architecture with Tailwind CSS v4, GSAP, ScrollTrigger, `@gsap/react`, Lenis and Lucide React. The supplied workspace is a Vite project (not Next.js), so the existing build architecture was retained rather than replacing working tooling. All React components, content and motion are implemented in that stack.

## Brand identity — Obsidian / Ivory / Champagne

The visual system lives in `src/index.css` as design tokens:

| Role | Token | Value |
| --- | --- | --- |
| Primary foundation | `paper` | `#08090B` Midnight Obsidian |
| Secondary foundation | `mist` / `carbon` | `#0C0E11` / `#101216` |
| Elevated surface | `graphite` / `elevated` | `#171A20` / `#1D2026` |
| Primary text | `ink` | `#F5F1E8` Warm Ivory |
| Secondary text | `soft` | `#E8E3D9` Soft Ivory |
| Supporting text | `muted` | `#9A9DA4` (AA-safe body grey) |
| Fine labels | `dim` | `#7F838B` Muted Grey |
| Signature accent | `gold` | `#D8B875` Champagne Gold |
| Metallic detail | `gold-soft` / `gold-antique` / `gold-bright` | `#C6A96C` / `#A88950` / `#E8CA89` |
| Atmospheric depth | `bronze` | `#292116` |
| Borders | `line` | `#29251E` |
| Footer | `void` | `#070809` |

Gold is used deliberately, not decoratively: primary CTAs, the active navigation rule, the selected pricing plan, meaningful icons and the footer wordmark. Typography pairs Cormorant Garamond (editorial display) with Manrope (UI and body). All legacy token names were re-pointed to the dark palette so every existing component inherits the new identity without duplicated styles.

## Structure

```
src/
    App.tsx                        layout: header, five main sections, footer, floating actions
    SmoothScroll.tsx               global Lenis lifecycle (single instance)
    lib/lenis.ts                   Lenis + GSAP ticker / ScrollTrigger bridge
  components/
    Header.tsx                   sticky header + animated, accessible mobile navigation
    Footer.tsx                   brand-signature footer
    FloatingActions.tsx          fixed WhatsApp + call actions
    ui.tsx                       brand mark, buttons, section headings
    sections/
      Hero.tsx                   01 — hero
      Services.tsx               02 — services
      Work.tsx                   03 — selected work (with accessible preview dialog)
      Approach.tsx               04 — why Lush + four-stage approach
      Contact.tsx                05 — pricing + contact form
    visuals/                     CSS/React interface mockups and concept project artwork
  lib/
    motion.ts                    shared GSAP + ScrollTrigger reveal system
    contact.ts                   contact details, service values, cross-section preset event
public/images/                   original art-directed imagery used inside mockups
```

There are exactly five `<section>` elements inside `<main>`; the header and footer are separate layout landmarks.

## Smooth scrolling (Lenis)

A single global Lenis instance lives in `src/lib/lenis.ts` and is mounted once via `SmoothScroll`. It is ticked from **GSAP's ticker** (`autoRaf: false`) so ScrollTrigger and Lenis share one animation loop. `lenis.on("scroll", ScrollTrigger.update)` keeps existing reveal, parallax and progress-line animations in sync.

Native window scroll is still written, so the fixed header, gold progress bar and `window.scrollY` listeners are unchanged. Programmatic jumps (anchor transitions, mobile menu, contact preset, history restore) go through `lenisScrollTo`. Nested surfaces (mobile overlay, project dialog) use `data-lenis-prevent` and pause Lenis while open. Touch devices keep native momentum (`syncTouch: false`). `prefers-reduced-motion` is honoured by Lenis (`respectReducedMotion: true`) — smoothing is disabled, programmatic scrolls are instant. CSS `scroll-behavior: smooth` was removed so it does not stack with Lenis.

## Contact form (Web3Forms)

The form performs real submissions to Web3Forms. There is no fake success state: the confirmation is only rendered after a successful API response, and failures display the API/service error with a WhatsApp fallback.

### Add your access key

1. Create a form at <https://web3forms.com> using the inbox that should receive enquiries.
2. Copy the access key.
3. Create a file named **`.env.local`** in the project root (next to `package.json`) with:

   ```bash
   VITE_WEB3FORMS_ACCESS_KEY=your-real-access-key
   ```

4. Restart the dev server. For production, add the same variable to your hosting provider's environment variables and rebuild with `npm run build`.

`.env.example` documents the variable. Web3Forms access keys are intended for client-side forms (they are not secrets), but never commit the real key. Add `.env.local` to your deployment secrets.

Until a key is configured, the form shows an honest configuration notice and will not pretend to send. Server-side validation is handled by Web3Forms as the receiving service; the client validates all fields, includes a honeypot and `botcheck` protection, and never stores enquiry data locally.

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Interaction engine

All pointer-driven effects share a single `pointermove` subscription in `src/lib/pointer.ts` (rAF-coalesced, no React state on move). Components:

| Feature | Implementation | Gate |
| --- | --- | --- |
| Custom gold cursor + eased follower | `interactions/GlobalInteractions.tsx` | fine pointer + no reduced motion |
| Contextual cursor labels (`View study`, `Discuss`) | `data-cursor-label` attributes | same as above |
| Magnetic CTAs | `Magnetic` in `interactions/motion.tsx` | fine pointer + no reduced motion |
| Hero cursor spotlight | `interactions/HeroAtmosphere.tsx` | fine pointer + no reduced motion |
| Golden light trail | bounded canvas, ≤44 particles (≤22 low-power) | fine pointer + no reduced motion |
| Scroll progress indicator | rAF transform on a 2px champagne rule | always (static at 0 without JS) |
| Custom scrollbar + footer details | CSS tokens in `index.css`, `Footer.tsx` | always |
| Service card 3D hover | delegated engine, `useServiceTilt` | fine pointer only; keyboard focus lights the surface |
| Word-by-word hero entrance | `RevealWords` + GSAP timeline | skipped for reduced motion (copy visible immediately) |
| Premium anchor transitions | `PageTransition`, 300–500 ms wash + gold rule | disabled for reduced motion; native anchors used |

Notes on correctness:

- The project is a **single page**, so there is no client router and no page-transition dependency was added. Anchor navigation is intercepted only for valid in-page targets (modified clicks, external links and form submissions are untouched), then `history.pushState` is used so Back/Forward behave natively. Back to a non-hash URL scrolls home; direct hash URLs re-assert their position after the first frame.
- The 3D tilt caps **rotation by edge displacement** (≈9px) rather than angle alone, so wide editorial rows can never push their number/edge content outside the card. Tilt is invisible on touch and disabled under reduced motion.
- Canvas particle count, spawn rate and DPR are bounded; the loop stops when the hero leaves the viewport, the tab is hidden, or particles expire. Every listener, rAF and observer is cleaned up on unmount.

## Notes

- All project previews in “Selected Work” are clearly labelled concept studies. No client claims, testimonials, metrics or awards are invented.
- A canonical URL and absolute Open Graph image URL are intentionally omitted because the production domain has not been confirmed. Add them once the domain is verified.
- The light surfaces visible in the hero and portfolio are the deliberately framed product screenshots inside the mockups; all site chrome, panels and forms use the dark identity.
- Verified contrast: ivory/obsidian 17.7:1, ash/obsidian 8.3:1, body grey/obsidian 7.3:1, body grey/graphite 6.4:1, gold/obsidian 10.5:1, obsidian on gold CTA 10.3:1.
- Hero device study is a live CSS/React iPhone-style mockup rendering an in-theme website screen (no screenshot asset), so it stays crisp at every width and device pixel ratio.
- Images are served from `public/images` with explicit dimensions, lazy loading below the fold and async decoding. The project is built as a single HTML bundle by the supplied Vite configuration.
- Motion respects `prefers-reduced-motion`, focus states are visible, the mobile menu traps focus and supports Escape, and the project preview dialog is keyboard accessible.
