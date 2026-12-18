import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { componentRegistry } from "./quartz/components/registry"
import DiruLogo from "./quartz/components/DiruLogo"
import { withExcalidrawLinks } from "./quartz/components/excalidrawLinks"
import * as ExternalPlugin from "./.quartz/plugins"

// Use the DIRU logo as the site title. Registered before loading, so it takes the page-title slot.
componentRegistry.register("@quartz-community/page-title", DiruLogo, "@quartz-community/page-title")

// The explorer leaves out the tags folder.
ExternalPlugin.Explorer({
  filterFn: (node) => node.slugSegment !== "tags",
})

const config = await loadQuartzConfig()

// Make links on shapes and `[[wikilinks]]` in text clickable in Excalidraw drawings.
for (const pageType of config.plugins.pageTypes ?? []) {
  if (pageType.name === "ExcalidrawPage") withExcalidrawLinks(pageType)
}

export default config
export const layout = await loadQuartzLayout()
