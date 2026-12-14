import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { componentRegistry } from "./quartz/components/registry"
import DiruLogo from "./quartz/components/DiruLogo"
import { withExcalidrawLinks } from "./quartz/components/excalidrawLinks"
import * as ExternalPlugin from "./.quartz/plugins"

// Use the DIRU logo as the site title. Registered before loading, so it takes the page-title slot.
componentRegistry.register("@quartz-community/page-title", DiruLogo, "@quartz-community/page-title")

// Two languages, one tree: the explorer lists only the language being read. English lives under
// `en/`, Vietnamese at the root. These run in the browser, so they must not use anything outside
// themselves (see util/siteLang.ts for the same rule on the build side).
ExternalPlugin.Explorer({
  filterFn: (node) => {
    if (node.slugSegment === "tags") return false
    const reading = document.body?.dataset?.slug ?? ""
    const english = reading === "en" || reading.startsWith("en/")
    const top = node.slugSegments?.[0]
    return english ? top === "en" : top !== "en"
  },
  mapFn: (node) => {
    // Reading English: show the notes of en/ directly under the explorer, without an "en" folder.
    if (node.slugSegments?.length === 0) {
      const reading = document.body?.dataset?.slug ?? ""
      if (reading === "en" || reading.startsWith("en/")) {
        const en = node.children.find((child) => child.slugSegments?.join("/") === "en")
        if (en) node.children = en.children
      }
    }
    return node
  },
})

const config = await loadQuartzConfig()

// Make links on shapes and `[[wikilinks]]` in text clickable in Excalidraw drawings.
for (const pageType of config.plugins.pageTypes ?? []) {
  if (pageType.name === "ExcalidrawPage") withExcalidrawLinks(pageType)
}

export default config
export const layout = await loadQuartzLayout()
