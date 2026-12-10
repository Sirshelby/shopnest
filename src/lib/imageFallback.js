// Product photos load from the DummyJSON CDN. If one fails (offline, blocked, removed),
// show a neutral placeholder instead of a broken image icon.
export function installImageFallback() {
  window.addEventListener(
    'error',
    (e) => {
      const img = e.target
      if (!(img instanceof HTMLImageElement) || img.dataset.fellBack) return
      img.dataset.fellBack = '1'
      img.src = '/images/placeholder.svg'
    },
    true,
  )
}
