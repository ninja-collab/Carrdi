import { BRAND } from '../brand.js'

// PLACEHOLDERS from the design. Swap in real, consented customer quotes
// (and real photos) before launch.
const quote = `I travelled through six countries in one month and never once had to think about my card. ${BRAND} just worked everywhere. No declines, no fees, no drama.`

export const testimonials = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  quote,
  name: 'Ada Nwosu',
  role: `${BRAND} User`,
}))
