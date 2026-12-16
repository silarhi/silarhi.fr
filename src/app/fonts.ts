import { Lato, Montserrat } from 'next/font/google'

// Only the weights the pages use: each one is a file preloaded ahead of the first paint
export const lato = Lato({
    subsets: ['latin'],
    weight: ['400', '700'],
    display: 'swap',
    variable: '--body-font',
})

// Only draws the "SILARHI" wordmark next to the logo (regular weight): a static 400 file, not the variable font, and
// not preloaded, so it stays off the critical path. The fallback is metric-adjusted, so the swap shifts nothing.
export const montserrat = Montserrat({
    subsets: ['latin'],
    weight: '400',
    display: 'swap',
    preload: false,
    variable: '--brand-font',
})
