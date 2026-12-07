import type { KeyboardEvent } from 'react'

// Keep keyboard navigation inside the active modal, including at both ends.
export function trapDialogFocus(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key !== 'Tab') return
  const controls = [
    ...event.currentTarget.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ].filter((element) => element.getClientRects().length > 0)
  if (!controls.length) {
    event.preventDefault()
    return
  }
  const first = controls[0],
    last = controls[controls.length - 1]
  const active = document.activeElement
  if (
    event.shiftKey &&
    (active === first || !controls.includes(active as HTMLElement))
  ) {
    event.preventDefault()
    last.focus()
  } else if (
    !event.shiftKey &&
    (active === last || !controls.includes(active as HTMLElement))
  ) {
    event.preventDefault()
    first.focus()
  }
}
