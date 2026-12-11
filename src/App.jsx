import { useEffect, useRef } from 'react'
import Page from './Page.jsx'
import { bodyClass, bodyStyle, scripts } from './legacy.js'

const WA = 'https://wa.me/918075988090?text=' + encodeURIComponent("Hi Zetron Tech! I saw this digital wedding invitation and I'd like to know more about your wedding cards.")

// The original page scripts expect to run while the page loads: replay DOMContentLoaded / load for them.
const shimReady = () => {
  const d = document.addEventListener.bind(document), w = window.addEventListener.bind(window)
  document.addEventListener = (t, f, o) => (t === 'DOMContentLoaded' ? setTimeout(() => f(new Event(t)), 0) : d(t, f, o))
  window.addEventListener = (t, f, o) => (t === 'load' || t === 'DOMContentLoaded' ? setTimeout(() => f(new Event(t)), 0) : w(t, f, o))
  return () => { document.addEventListener = d; window.addEventListener = w }
}
const run = (s) =>
  new Promise((resolve) => {
    const el = document.createElement('script')
    if (s.src) { el.src = s.src.startsWith('http') || s.src.startsWith('/') ? s.src : '/' + s.src; el.async = false; el.onload = el.onerror = resolve }
    else el.text = s.code
    document.body.appendChild(el)
    if (!s.src) resolve()
  })

export default function App() {
  const started = useRef(false)
  useEffect(() => {
    if (started.current) return
    started.current = true
    if (bodyClass) document.body.className = bodyClass
    if (bodyStyle) document.body.style.cssText = bodyStyle
    const restore = shimReady()
    ;(async () => {
      for (const s of scripts) await run(s)
      setTimeout(restore, 500)
    })()
  }, [])
  return (
    <>
      <Page />
      <a className="zt-credit" href={WA} target="_blank" rel="noopener noreferrer" aria-label="Crafted by Zetron Tech on WhatsApp">
        Crafted by
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44a9.38 9.38 0 0 1 6.68 2.77 9.38 9.38 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.45 9.44zm8.04-17.48A11.3 11.3 0 0 0 12.05.67C5.78.67.67 5.77.67 12.04c0 2 .52 3.96 1.52 5.69L.57 23.33l5.73-1.5a11.33 11.33 0 0 0 5.74 1.46h.01c6.27 0 11.38-5.1 11.38-11.37 0-3.04-1.18-5.9-3.34-8.04z"/></svg>
        <b>Zetron Tech</b>
      </a>
    </>
  )
}
