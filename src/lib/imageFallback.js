// Product photos are hotlinked from Wikimedia Commons. If one fails to load
// (offline, blocked, file renamed), swap in the local illustration instead.
export function installImageFallback() {
  window.addEventListener(
    'error',
    (e) => {
      const img = e.target
      if (!(img instanceof HTMLImageElement) || img.dataset.fellBack) return
      img.dataset.fellBack = '1'
      const slug = img.src.match(/#shopnest=([a-z0-9-]+)/)?.[1]
      img.src = slug ? `/images/products/${slug}.svg` : '/images/placeholder.svg'
    },
    true,
  )
}
