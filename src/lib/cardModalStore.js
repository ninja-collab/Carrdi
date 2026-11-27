// Anything on the page can open the card modal with a card preselected.
export const OPEN_EVENT = 'carrdi:open-card'

export function openCardModal(variant = 'blue') {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { variant } }))
}
