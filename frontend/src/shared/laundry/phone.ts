/**
 * Kenyan mobile/landline helpers. Accepts 07XX…, 01XX…, 7XX…, 2547XX… and
 * +2547XX… and normalises to +254 7XX XXX XXX.
 */
export function normaliseKenyanPhone(input: string): string | null {
  const digits = input.replace(/\D/g, '')
  let local: string
  if (digits.startsWith('254')) local = digits.slice(3)
  else if (digits.startsWith('0')) local = digits.slice(1)
  else local = digits
  if (!/^[17]\d{8}$/.test(local)) return null
  return `+254${local}`
}

export function formatKenyanPhone(e164: string): string {
  const local = e164.replace(/^\+254/, '')
  return `+254 ${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`
}

/** Light as-you-type formatting for the local part after +254. */
export function formatLocalInput(input: string): string {
  let d = input.replace(/\D/g, '')
  if (d.startsWith('254')) d = d.slice(3)
  if (d.startsWith('0')) d = d.slice(1)
  d = d.slice(0, 9)
  return [d.slice(0, 3), d.slice(3, 6), d.slice(6)].filter(Boolean).join(' ')
}

export function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
}
