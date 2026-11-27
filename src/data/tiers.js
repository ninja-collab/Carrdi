import { BRAND } from '../brand.js'

// NOTE: the three tiers share one feature list in the design. Replace the
// lists below with what each tier really includes before launch.
const shared = [
  'Physical white card',
  'Virtual card included',
  'Zero foreign transaction fees',
  'Multi currency support',
  'Email support',
]

export const tiers = [
  {
    id: 'classic',
    tier: 'Tier 1',
    name: `Classic ${BRAND}`,
    blurb: 'The starter card for smart spenders. Everything you need to go global without the complexity.',
    price: '$9',
    cta: 'Get Classic',
    featuresTitle: 'Classic features:',
    features: shared,
  },
  {
    id: 'standard',
    tier: 'Tier 2',
    name: `Standard ${BRAND}`,
    blurb: 'More power for more movement. Built for frequent travellers and everyday global spenders.',
    price: '$29',
    cta: 'Get Standard',
    featuresTitle: 'Standard features:',
    features: shared,
    popular: true,
  },
  {
    id: 'elite',
    tier: 'Tier 3',
    name: `Elite ${BRAND}`,
    blurb: 'The full experience, for the person who wants nothing held back.',
    price: '$59',
    cta: 'Get Elite',
    featuresTitle: 'Elite features:',
    features: shared,
  },
]
