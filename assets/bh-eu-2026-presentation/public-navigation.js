(function () {
  'use strict'

  // Keep the context menu out of this audience deck. Slide navigation uses
  // Slidev's normal keyboard controls.
  window.addEventListener('contextmenu', function (event) {
    event.preventDefault()
    event.stopImmediatePropagation()
  }, true)
})()
