// DIRU header logo: the round seal (SVG export of brand board "08 Avatar"), with the vine "I"
// alone on narrow screens, where the ring lettering would be too small to read.
// Both are quartz/static SVGs inlined unchanged, so their Cinzel text uses the page's web font.
// Replaces the page-title component (registered in quartz.ts). Colors: styles/custom.scss.
import { readFileSync } from "node:fs"
import { pathToRoot } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

const load = (name: string) => {
  const source = readFileSync(`quartz/static/${name}`, "utf8")
  return {
    viewBox: source.match(/viewBox="([^"]+)"/)![1],
    body: source.slice(source.indexOf(">") + 1, source.lastIndexOf("</svg>")),
  }
}

const seal = load("diru-seal.svg")
const symbol = load("diru-symbol-light.svg")

const DiruLogo: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => (
  <h2 class={`${displayClass ?? ""} page-title`}>
    <a href={pathToRoot(fileData.slug!)} aria-label="DIRU">
      <svg
        class="diru-seal"
        viewBox={seal.viewBox}
        // sized here too, so a missing or outdated stylesheet cannot blow it up
        width="180"
        height="180"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: seal.body }}
      />
      <svg
        class="diru-symbol"
        // hidden here too, so a missing or cached older stylesheet never shows it beside the seal
        style="display: none"
        viewBox={symbol.viewBox}
        width="24"
        height="46"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: symbol.body }}
      />
    </a>
  </h2>
)

// Deterrent against casual copying (not real protection: DevTools, view-source and screenshots
// still work). Blocks copy/cut/select/context menu/dragging outside form fields, and adds a faint
// watermark. Styles: styles/custom.scss.
DiruLogo.afterDOMLoaded = `
(() => {
  const editable = (t) => t instanceof Element && !!t.closest("input, textarea, [contenteditable='true']")
  const block = (e) => { if (!editable(e.target)) e.preventDefault() }
  for (const type of ["copy", "cut", "contextmenu", "dragstart", "selectstart"]) {
    document.addEventListener(type, block)
  }
  document.addEventListener("keydown", (e) => {
    if (editable(e.target)) return
    const k = e.key.toLowerCase()
    if ((e.ctrlKey || e.metaKey) && ["c", "x", "s", "p", "u", "a"].includes(k)) e.preventDefault()
  })
  if (!document.getElementById("diru-watermark")) {
    const text = "DIRU \u00b7 " + location.hostname
    const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='320' height='220'><text x='50%' y='50%' font-family='Inter,sans-serif' font-size='16' fill='%23808080' fill-opacity='0.14' text-anchor='middle' transform='rotate(-25 160 110)'>" + text + "</text></svg>"
    const el = document.createElement("div")
    el.id = "diru-watermark"
    el.setAttribute("aria-hidden", "true")
    el.style.backgroundImage = 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'
    document.body.appendChild(el)
  }
})()
`

export default (() => DiruLogo) satisfies QuartzComponentConstructor
