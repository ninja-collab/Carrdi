import { BRAND } from '../brand.js'

// Copy for the three cards. Every claim here already appears elsewhere on the
// site (fees, alerts, virtual card, no credit checks). Keep it that way.
export const showcaseCards = [
  {
    id: 'blue',
    variant: 'blue',
    name: 'Cobalt Blue',
    kicker: 'The Bold',
    promise: 'Walk into every room and every checkout like you own it.',
    accent: '#7ea4ff',
    points: [
      {
        t: 'Zero foreign fees',
        d: 'Spend abroad without the sting. Every purchase is exactly what it says. Nothing added, nothing hidden.',
      },
      {
        t: 'Instant alerts',
        d: 'Every transaction triggers a real time alert straight to your phone, so you are always the first to know.',
      },
      {
        t: 'Virtual card on day one',
        d: 'Use it online the moment you sign up, while your physical card makes its way to your door.',
      },
    ],
  },
  {
    id: 'black',
    variant: 'black',
    name: 'Charcoal',
    kicker: 'The Stealth',
    promise: 'You know what you have. You never have to show it.',
    accent: '#d8d8de',
    points: [
      {
        t: 'Quiet by design',
        d: 'A matte, understated finish that stays out of the spotlight and lets your moves do the talking.',
      },
      {
        t: 'Pay in any currency',
        d: 'Tap, swipe, or pay online anywhere in the world. The conversion happens automatically.',
      },
      {
        t: 'No credit checks',
        d: 'Create your account in under two minutes. No complicated forms and no credit checks.',
      },
    ],
  },
  {
    id: 'white',
    variant: 'white',
    name: 'White',
    kicker: 'The Classic',
    promise: 'Clean. Minimal. Effortless. Let your moves speak louder than your card.',
    accent: '#ffffff',
    points: [
      {
        t: 'One card, every expense',
        d: 'Groceries in Lagos. Coffee in London. Hotels in Dubai. It works wherever life takes you.',
      },
      {
        t: 'Multi currency support',
        d: `Spend across currencies without switching cards or accounts. ${BRAND} handles the rest.`,
      },
      {
        t: 'Ready in minutes',
        d: 'Free to start, with a virtual card you can use the moment you sign up.',
      },
    ],
  },
]
