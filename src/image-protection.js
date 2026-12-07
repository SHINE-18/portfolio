// Modular baseline image protection — set to false to disable
export const IMAGE_PROTECTION_ENABLED = true

if (IMAGE_PROTECTION_ENABLED && typeof document !== 'undefined') {
  const isImage = (target) => target instanceof HTMLImageElement

  document.addEventListener('contextmenu', (e) => {
    if (isImage(e.target)) e.preventDefault()
  })

  document.addEventListener('dragstart', (e) => {
    if (isImage(e.target)) e.preventDefault()
  })
}

