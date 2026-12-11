import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { componentRegistry } from "./quartz/components/registry"
import DiruLogo from "./quartz/components/DiruLogo"

// Use the DIRU logo as the site title. Registered before loading, so it takes the page-title slot.
componentRegistry.register("@quartz-community/page-title", DiruLogo, "@quartz-community/page-title")

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
