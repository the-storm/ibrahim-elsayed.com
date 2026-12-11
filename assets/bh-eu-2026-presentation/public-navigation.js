(function () {
  'use strict'

  // This is a read-only audience deck. Keep the browser's context menu and
  // Slidev's presenter controls out of the viewing experience.
  window.addEventListener('contextmenu', function (event) {
    event.preventDefault()
    event.stopImmediatePropagation()
  }, true)

  window.addEventListener('click', function (event) {
    if (event.button !== 0 || event.defaultPrevented)
      return

    const target = event.target
    if (!(target instanceof Element) || !target.closest('.slidev-slide-container'))
      return

    // Leave links and native media controls usable.
    if (target.closest('a, button, input, textarea, select, video, audio, [contenteditable], [role="button"]'))
      return

    if (window.getSelection()?.toString())
      return

    event.preventDefault()
    event.stopImmediatePropagation()

    const key = event.clientX >= window.innerWidth / 2 ? 'ArrowRight' : 'ArrowLeft'
    document.dispatchEvent(new KeyboardEvent('keydown', {
      key,
      code: key,
      bubbles: true,
      cancelable: true,
    }))
  }, true)
})()
