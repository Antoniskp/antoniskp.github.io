(() => {
  const viewer = document.createElement('dialog')
  if (!viewer.showModal) return
  viewer.className = 'photo-viewer'
  viewer.setAttribute('aria-label', 'Photo preview')
  const photo = document.createElement('img')
  const close = document.createElement('button')
  close.type = 'button'
  close.setAttribute('aria-label', 'Close photo')
  close.textContent = '×'
  viewer.append(photo, close)
  document.body.append(viewer)

  close.addEventListener('click', () => viewer.close())
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close()
  })

  for (const link of document.querySelectorAll('figure a[href]')) {
    const thumb = link.querySelector('img')
    if (!thumb || !/\.(jpe?g|png|webp|avif)$/i.test(link.pathname)) continue
    link.setAttribute('aria-haspopup', 'dialog')
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      photo.src = link.href
      photo.alt = thumb.alt
      viewer.showModal()
    })
  }
})()
