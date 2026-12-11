(function () {
  'use strict'

  // Keep the context menu out of this audience deck. Slide navigation uses
  // Slidev's normal keyboard controls.
  window.addEventListener('contextmenu', function (event) {
    event.preventDefault()
    event.stopImmediatePropagation()
  }, true)

  // Navigation on the slide canvas is keyboard-only; the explicit controls
  // below are the sole mouse navigation targets. Keep links and media usable.
  window.addEventListener('click', function (event) {
    const target = event.target
    if (!(target instanceof Element))
      return
    const button = target.closest('#public-slide-controls button')
    if (button) {
      event.preventDefault()
      event.stopImmediatePropagation()
      button.blur()
      const key = button.dataset.key
      document.dispatchEvent(new KeyboardEvent('keydown', {
        key,
        code: key,
        bubbles: true,
        cancelable: true,
      }))
      document.dispatchEvent(new KeyboardEvent('keyup', {
        key,
        code: key,
        bubbles: true,
        cancelable: true,
      }))
      return
    }
    if (!target.closest('.slidev-slide-container'))
      return
    if (target.closest('a, video, audio'))
      return
    event.stopImmediatePropagation()
  }, true)

  function mountControls() {
    if (document.getElementById('public-slide-controls'))
      return

    const style = document.createElement('style')
    style.textContent = `
      #public-slide-controls {
        position: fixed;
        right: 6.3rem;
        bottom: 0.5rem;
        z-index: 1000;
        display: flex;
        gap: 0.45rem;
      }
      #public-slide-controls button {
        display: grid;
        place-items: center;
        width: 2.25rem;
        height: 2.25rem;
        padding: 0;
        border: 1px solid rgb(255 255 255 / 0.42);
        border-radius: 0.45rem;
        background: rgb(20 28 38 / 0.58);
        color: white;
        font: 1.65rem/1 Arial, sans-serif;
        cursor: pointer;
        opacity: 0.7;
        transition: opacity 120ms ease, background-color 120ms ease;
      }
      #public-slide-controls button:hover,
      #public-slide-controls button:focus-visible {
        background: rgb(20 28 38 / 0.88);
        opacity: 1;
      }
      #public-slide-controls button:focus-visible {
        outline: 2px solid #36cdff;
        outline-offset: 2px;
      }
      @media (max-width: 600px) {
        #public-slide-controls { right: 2.9rem; bottom: 0.3rem; }
        #public-slide-controls button { width: 1.9rem; height: 1.9rem; }
      }
    `
    document.head.appendChild(style)

    const controls = document.createElement('nav')
    controls.id = 'public-slide-controls'
    controls.setAttribute('aria-label', 'Slide navigation')

    for (const [label, symbol, key] of [
      ['Previous slide or step', '‹', 'ArrowLeft'],
      ['Next slide or step', '›', 'ArrowRight'],
    ]) {
      const button = document.createElement('button')
      button.type = 'button'
      button.setAttribute('aria-label', label)
      button.title = label
      button.textContent = symbol
      button.dataset.key = key
      controls.appendChild(button)
    }

    document.body.appendChild(controls)
  }

  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', mountControls, { once: true })
  else
    mountControls()
})()
