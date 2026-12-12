// DIRU header logo: the round seal (SVG export of brand board "08 Avatar"), with the vine "I"
// alone on narrow screens, where the ring lettering would be too small to read.
// Both are quartz/static SVGs inlined unchanged, so their Cinzel text uses the page's web font.
// Replaces the page-title component (registered in quartz.ts). Colors: styles/custom.scss.
import { readFileSync } from "node:fs"
import { pathToRoot } from "../util/path"
import { protectContent } from "./contentProtection"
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

// DiruLogo is on every page, so the copy deterrents (switch in contentProtection.ts) apply site-wide.
protectContent(DiruLogo)

export default (() => DiruLogo) satisfies QuartzComponentConstructor
