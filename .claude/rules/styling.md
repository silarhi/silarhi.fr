---
paths:
    - 'src/**/*.tsx'
    - 'src/app/globals.css'
    - 'src/app/fonts.ts'
    - 'src/utils/lib.ts'
    - 'postcss.config.js'
---

# Styling

- Use **Tailwind CSS** utility classes exclusively
- Follow SILARHI design system: rounded corners, soft shadows, generous spacing
- Use the `cn()` utility from `@/utils/lib` for conditional class composition in server components
- **Client bundle: `clsx`, never `cn()`**. `cn()` runs tailwind-merge (~9 kB gzipped), which must stay out of the
  browser. In a `'use client'` file and in every module one imports (`ui/button`, `ui/badge`, `ui/icons`,
  `components/forms/*`…), import `clsx` from `clsx` with the same object syntax. Nothing merges the classes there, so
  no two classes of an element may set the same property: pick each one with a condition
  (`{ absolute: !floating, fixed: floating }`), and give `Button` / `Badge` a prop or a variant (`shape="pill"`,
  `variant="solid"`) rather than a `className` that overrides their colours, padding or radius
- Use object syntax for conditional classes in `cn()` / `clsx()`:
    - ✅ Good: `cn('base-classes', { 'conditional-class': condition })`
    - ❌ Bad: `className={\`base-classes ${condition ? 'conditional-class' : ''}\``
    - ❌ Bad: `className={condition ? 'class-a' : 'class-b'}`
- Don't use template literals or ternaries for dynamic className: use `cn()` (or `clsx()` in the client bundle) with object syntax
- **Compute classes inline** - avoid storing className in intermediate constants before passing to `cn()`

## Fonts

- Fonts configured in `src/app/fonts.ts` via `next/font/google`: Lato (body, `--body-font`) and Montserrat (brand, `--brand-font`)
- Lato loads only weights 400 and 700, each preloaded: using another weight (`font-light`, …) means adding it there
- Montserrat only draws the "SILARHI" wordmark (navbar, footer): weight 400, not preloaded

## Animations

- CSS only, no animation library: nothing to download or hydrate for them
- `FadeInWhenVisible` (server component) fades its content in as it scrolls into view with a CSS scroll-driven animation (`.fade-in-on-scroll` in `globals.css`, `animation-timeline: view()`); `delay` staggers siblings. Browsers without scroll-driven animations and reduced-motion visitors get the content without the effect, never hidden. Below the fold only: above-the-fold content (heroes, the contact form, the 404 message) is rendered without it
- The lightbox animates with `animate-lightbox-*` theme tokens and stays mounted with `data-state="closed"` while it fades out
- Smooth scrolling enabled globally (see `src/app/layout.tsx`)
