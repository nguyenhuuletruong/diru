// DIRU header logo: the round seal (SVG export of brand board "08 Avatar"), with the vine "I"
// alone on narrow screens, where the ring lettering would be too small to read.
// Both are quartz/static SVGs inlined unchanged, so their Cinzel text uses the page's web font.
// Replaces the page-title component (registered in quartz.ts). Colors: styles/custom.scss.
import { readFileSync } from "node:fs"
import { FullSlug, pathToRoot } from "../util/path"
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

// The seal inside its home link. Also used by the 404 page, which has no sidebar.
export const DiruMark = ({ href }: { href: string }) => (
  <h2 class="page-title">
    <a href={href} aria-label="DIRU">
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

const DiruLogo: QuartzComponent = (props: QuartzComponentProps) => {
  const { fileData, displayClass } = props
  return (
    <div class={`${displayClass ?? ""} diru-brand`}>
      <DiruMark href={pathToRoot(fileData.slug as FullSlug)} />
    </div>
  )
}

export default (() => DiruLogo) satisfies QuartzComponentConstructor
