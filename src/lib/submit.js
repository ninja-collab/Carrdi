// Form submissions.
//
// By default the site runs as a working PROTOTYPE: nothing is sent anywhere and
// every form succeeds after a short pause, so the whole flow (create card,
// envelope reveal, newsletter) works on any host.
//
// To collect real submissions with Netlify Forms, set this in Netlify under
// Site configuration > Environment variables, then redeploy:
//   VITE_FORMS=netlify
// (and make sure form detection is switched on under Forms in Netlify).
export const LIVE = import.meta.env.VITE_FORMS === 'netlify'

export async function submitForm(formName, fields) {
  if (!LIVE) {
    await new Promise((resolve) => setTimeout(resolve, 750))
    return
  }
  const res = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ 'form-name': formName, 'bot-field': '', ...fields }).toString(),
  })
  if (!res.ok) throw new Error('form request failed')
}
