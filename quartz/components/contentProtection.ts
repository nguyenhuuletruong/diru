// Light deterrents against casual copying of the site's text and diagrams.
//
// This is NOT real protection: anyone can still view the source, use developer tools, turn
// JavaScript off, save the page from the network tab, or take a screenshot (a website cannot
// block those). It only makes copying by selecting, copying, printing and saving less convenient.
//
// To turn everything off, set PROTECT_CONTENT to false (or WATERMARK for just the watermark).
import type { QuartzComponent } from "./types"

export const PROTECT_CONTENT = true
export const WATERMARK = true

// Selection is only disabled with CSS, never by hiding content, so screen readers still read
// the text. Form fields (such as the search box) stay selectable.
const css = `
body {
  -webkit-user-select: none;
  user-select: none;
  -webkit-touch-callout: none;
}
input,
textarea,
[contenteditable="true"] {
  -webkit-user-select: text;
  user-select: text;
}
img,
svg,
svg image {
  -webkit-user-drag: none;
  user-drag: none;
}
#diru-watermark {
  position: fixed;
  inset: 0;
  z-index: 9999;
  pointer-events: none;
  background-repeat: repeat;
}
@media print {
  html,
  body {
    display: none !important;
  }
}
`

// The listeners are on `document`, which single page navigation keeps, so they stay bound.
// Only the watermark (inside <body>, which navigation replaces) is put back after each "nav".
const script = (watermark: boolean) => `
(() => {
  const editable = (target) => {
    const element = target instanceof Element ? target : target && target.parentElement
    return !!element && !!element.closest("input, textarea, [contenteditable='true']")
  }
  const block = (event) => { if (!editable(event.target)) event.preventDefault() }
  for (const type of ["copy", "cut", "contextmenu", "dragstart", "selectstart"]) {
    document.addEventListener(type, block)
  }
  document.addEventListener("keydown", (event) => {
    if (editable(event.target) || !(event.ctrlKey || event.metaKey)) return
    if (["c", "x", "a", "s", "p"].includes(event.key.toLowerCase())) event.preventDefault()
  })

  const refresh = () => {
    for (const image of document.querySelectorAll("img")) image.setAttribute("draggable", "false")
    if (!${watermark} || document.getElementById("diru-watermark")) return
    const text = "DIRU \\u00b7 " + location.hostname
    const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='320' height='220'><text x='50%' y='50%' font-family='Inter,sans-serif' font-size='16' fill='%23808080' fill-opacity='0.14' text-anchor='middle' transform='rotate(-25 160 110)'>" + text + "</text></svg>"
    const mark = document.createElement("div")
    mark.id = "diru-watermark"
    mark.setAttribute("aria-hidden", "true")
    mark.style.backgroundImage = 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'
    document.body.appendChild(mark)
  }
  refresh()
  document.addEventListener("nav", refresh)
})()
`

const asList = (value: unknown) => [value].flat().filter(Boolean) as string[]

/** Adds the deterrents to a component that is on every page (its styles and script go site-wide). */
export function protectContent(component: QuartzComponent) {
  if (!PROTECT_CONTENT) return
  component.css = [...asList(component.css), css]
  component.afterDOMLoaded = [...asList(component.afterDOMLoaded), script(WATERMARK)]
}
