// Makes links in Excalidraw drawings clickable on the site.
//
// The Excalidraw plugin draws each drawing as one SVG at build time and only turns embedded notes
// into links. This wraps its page body and adds anchors to that SVG for:
//   - a link set on any shape or text (`[[Note]]` or a URL)
//   - `[[wikilinks]]` written inside a text element
// It lives here because `.quartz/` is reinstalled by CI, so patches there would be lost.
import { FullSlug, resolveRelative, slugifyFilePath, transformLink } from "../util/path"

/* eslint-disable @typescript-eslint/no-explicit-any */
type Element = Record<string, any>
type Target = { href: string; slug?: string; external: boolean; label: string }
type Resolve = (raw: string) => Target | null

const WIKILINK = /\[\[([^[\]]+?)\]\]/g

// The plugin (1.2.0) asks for the Virgil handwriting font at an address that returns 404.
const BROKEN_FONT =
  "https://unpkg.com/@excalidraw/excalidraw@0.17.0/dist/prod/Virgil-Regular-hO16.woff2"
const VIRGIL =
  "https://cdn.jsdelivr.net/npm/@excalidraw/excalidraw@0.18.0/dist/prod/fonts/Virgil/Virgil-Regular.woff2"

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

const unescapeHtml = (s: string) =>
  s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")

function splitWikilink(inner: string) {
  const [target, ...alias] = inner.split(/\\?\|/)
  return { target: target.trim(), alias: alias.join("|").trim() }
}

function makeResolver(props: any): Resolve {
  const slug = props.fileData.slug as FullSlug
  const allFiles: any[] = props.allFiles ?? []
  const allSlugs: FullSlug[] = props.ctx.allSlugs
  const known = new Set<string>([...allSlugs, ...allFiles.map((f) => f.slug)])
  const strategy = props.ctx.cfg.configuration.links?.markdownLinkResolution ?? "shortest"

  return (raw) => {
    const value = raw.trim()
    if (/^(https?:\/\/|mailto:)/i.test(value)) {
      return { href: value, external: true, label: value }
    }
    const wiki = /^\[\[([^[\]]+)\]\]$/.exec(value)
    if (!wiki) return null

    const { target } = splitWikilink(wiki[1])
    const [path, ...heading] = target.split("#")
    if (!path) return null

    const href = transformLink(slug, target, { strategy, allSlugs })
    const url = new URL(href, `https://site.invalid/${slug}`)
    let found = decodeURIComponent(url.pathname).slice(1)
    if (found === "" || found.endsWith("/")) found += "index"
    if (known.has(found)) return { href, slug: found, external: false, label: target }

    // Obsidian also lets a link name a note by its title or one of its aliases.
    const wanted = path.toLowerCase()
    const byName = allFiles.find((f) =>
      [f.frontmatter?.title, ...(f.frontmatter?.aliases ?? [])].some(
        (name) => String(name ?? "").toLowerCase() === wanted,
      ),
    )
    if (byName) {
      const anchor = heading.length ? href.slice(href.indexOf("#")) : ""
      return {
        href: resolveRelative(slug, byName.slug) + anchor,
        slug: byName.slug,
        external: false,
        label: target,
      }
    }

    console.warn(`[excalidraw-links] ${slug}: no page for [[${target}]]`)
    return null
  }
}

function anchor(target: Target, inner: string) {
  const external = target.external ? ' target="_blank" rel="noopener noreferrer"' : ""
  return `<a class="excalidraw-link" href="${escapeHtml(target.href)}"${external}>${inner}</a>`
}

function bounds(el: Element) {
  const points: [number, number][] =
    el.points?.length > 0
      ? el.points.map(([x, y]: [number, number]) => [el.x + x, el.y + y])
      : [
          [el.x, el.y],
          [el.x + el.width, el.y + el.height],
        ]
  const xs = points.map((p) => p[0])
  const ys = points.map((p) => p[1])
  const x = Math.min(...xs)
  const y = Math.min(...ys)
  return { x, y, width: Math.max(...xs) - x || 16, height: Math.max(...ys) - y || 16 }
}

function rotation(el: Element) {
  if (!el.angle) return ""
  const deg = (el.angle * 180) / Math.PI
  return ` transform="rotate(${deg}, ${el.x + el.width / 2}, ${el.y + el.height / 2})"`
}

/** The top-right corner of an element, following its rotation. */
function corner(el: Element) {
  const { x, y, width, height } = bounds(el)
  const angle = el.angle ?? 0
  const dx = width / 2
  const dy = -height / 2
  return [
    x + width / 2 + dx * Math.cos(angle) - dy * Math.sin(angle),
    y + height / 2 + dx * Math.sin(angle) + dy * Math.cos(angle),
  ]
}

export function addLinks(svg: string, elements: Element[], resolve: Resolve): string {
  const whole: { el: Element; target: Target }[] = []
  for (const el of elements) {
    if (el.isDeleted || !el.link || el.type === "embeddable" || el.type === "iframe") continue
    const target = resolve(el.link)
    if (target) whole.push({ el, target })
  }

  // The renderer writes one <text> per text element that has text, in element order.
  const texts = elements.filter((el) => !el.isDeleted && el.type === "text" && el.text)
  let index = 0
  svg = svg.replace(/<text [\s\S]*?<\/text>/g, (block) => {
    const el = texts[index++]
    if (!el) return block

    // `[[links]]` still visible in the text: link exactly those characters.
    if (/\[\[[^[\]]+\]\]/.test(block)) {
      return block.replace(WIKILINK, (match, inner) => {
        const target = resolve(unescapeHtml(match))
        if (!target) return match
        const { alias } = splitWikilink(inner)
        return anchor(target, `<tspan class="excalidraw-wikilink">${alias || match}</tspan>`)
      })
    }

    // Obsidian may show only the name and keep the link in `rawText`.
    for (const [match, inner] of String(el.rawText ?? "").matchAll(WIKILINK)) {
      const target = resolve(match)
      if (!target) continue
      const { target: name, alias } = splitWikilink(inner)
      const shown = escapeHtml(alias || name)
      let linked = false
      block = block.replace(/(<tspan [^>]*>)([^<]*)(<\/tspan>)/g, (line, open, text, close) => {
        if (linked || !text.includes(shown)) return line
        linked = true
        const link = anchor(target, `<tspan class="excalidraw-wikilink">${shown}</tspan>`)
        return open + text.replace(shown, () => link) + close
      })
      if (!linked && !el.link && !whole.some((w) => w.el === el)) whole.push({ el, target })
    }
    return block
  })

  if (whole.length === 0) return svg

  // Large areas first, so that a link inside a linked frame stays reachable.
  whole.sort((a, b) => {
    const one = bounds(a.el)
    const two = bounds(b.el)
    return two.width * two.height - one.width * one.height
  })

  let areas = ""
  let icons = ""
  for (const { el, target } of whole) {
    const { x, y, width, height } = bounds(el)
    const title = `<title>${escapeHtml(target.label)}</title>`
    areas += anchor(
      target,
      `${title}<rect class="excalidraw-link-area" x="${x}" y="${y}" width="${width}" height="${height}"${rotation(el)} />`,
    )
    const [right, top] = corner(el)
    icons += anchor(
      target,
      `${title}<g class="excalidraw-link-icon" transform="translate(${right - 6}, ${top - 12})">` +
        `<rect class="excalidraw-link-area" x="-3" y="-3" width="24" height="24" />` +
        `<path d="M11 3h6v6 M17 3l-8 8 M14 12v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4" /></g>`,
    )
  }

  // Click areas go under the drawing (the stylesheet lets clicks pass through it), icons on top.
  return svg
    .replace(/<g transform="translate\([^)]*\)">/, (group) => group + areas)
    .replace(/<\/g>\s*<\/svg>\s*$/, () => `${icons}</g></svg>`)
}

const css = `
.excalidraw-container svg * { pointer-events: none; }
.excalidraw-container svg a.excalidraw-link,
.excalidraw-container svg a.excalidraw-link * {
  pointer-events: all;
  cursor: pointer;
  -webkit-user-drag: none;
}
.excalidraw-container svg .excalidraw-wikilink { fill: var(--secondary); }
.excalidraw-container svg a.excalidraw-link:hover .excalidraw-wikilink { text-decoration: underline; }
.excalidraw-container svg .excalidraw-link-area { fill: transparent; stroke: none; }
.excalidraw-container svg .excalidraw-link-icon path {
  fill: none;
  stroke: var(--secondary);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
`

// Don't follow a link at the end of a drag that pans the drawing, and use the site's own
// page navigation for internal links (its router does not read the href of an SVG anchor).
const script = `
document.addEventListener("nav", () => {
  for (const container of document.querySelectorAll(".excalidraw-container")) {
    let start = null
    const down = (event) => { start = [event.clientX, event.clientY] }
    const click = (event) => {
      const link = event.target.closest("a.excalidraw-link")
      if (!link) return
      if (start && Math.hypot(event.clientX - start[0], event.clientY - start[1]) > 5) {
        event.preventDefault()
        event.stopPropagation()
        return
      }
      const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
      if (modified || link.getAttribute("target") === "_blank" || !window.spaNavigate) return
      event.preventDefault()
      event.stopPropagation()
      window.spaNavigate(new URL(link.getAttribute("href"), window.location.href))
    }
    // Without this a drag that starts on a link drags the link instead of panning.
    const dragstart = (event) => event.preventDefault()
    container.addEventListener("dragstart", dragstart)
    container.addEventListener("pointerdown", down)
    container.addEventListener("click", click)
    window.addCleanup(() => {
      container.removeEventListener("dragstart", dragstart)
      container.removeEventListener("pointerdown", down)
      container.removeEventListener("click", click)
    })
  }
})
`

const asList = (value: unknown) => [value].flat().filter(Boolean) as string[]

/** Wraps the Excalidraw page type so its drawings get clickable links. */
export function withExcalidrawLinks(pageType: any) {
  const createBody = pageType.body
  pageType.body = (options: unknown) => {
    const Body = createBody(options)

    const Linked = (props: any) => {
      const data = props.fileData.excalidrawData
      const resolve = makeResolver(props)

      // The plugin looks up an embedded note by slug, so `[[My Note]]` needs `my-note`.
      const elements = data.elements.map((el: Element) => {
        if (el.type !== "embeddable" && el.type !== "iframe") return el
        const target = el.link?.startsWith("[[") ? resolve(el.link) : null
        return target?.slug ? { ...el, link: `[[${slugifyFilePath(target.slug as any)}]]` } : el
      })

      const page = Body({
        ...props,
        fileData: { ...props.fileData, excalidrawData: { ...data, elements } },
      })
      const container = [page.props.children]
        .flat()
        .find((child: any) => child?.props?.class === "excalidraw-container")
      if (!container) {
        console.warn("[excalidraw-links] the Excalidraw plugin changed its page; links not added")
        return page
      }
      const html = container.props.dangerouslySetInnerHTML
      html.__html = addLinks(html.__html.replace(BROKEN_FONT, VIRGIL), elements, resolve)
      return page
    }

    Linked.css = [...asList(Body.css), css]
    Linked.beforeDOMLoaded = Body.beforeDOMLoaded
    Linked.afterDOMLoaded = [...asList(Body.afterDOMLoaded), script]
    return Linked
  }
}
