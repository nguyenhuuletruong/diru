// VI | EN switch. Goes to the same page in the other language when it exists, else to that
// language's home page. Pairing is by path (see util/siteLang.ts). Styles: styles/custom.scss.
import { FullSlug, resolveRelative } from "../util/path"
import {
  LANG_LABEL,
  SITE_LANGS,
  SiteLang,
  existingCounterpart,
  homeSlug,
  slugLang,
} from "../util/siteLang"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

const LanguageSwitch: QuartzComponent = ({ fileData, allFiles }: QuartzComponentProps) => {
  const slug = fileData.slug as FullSlug
  const current = slugLang(slug, fileData.frontmatter?.lang)
  const twin = existingCounterpart(slug, allFiles)

  // no English pages published yet (or they are all drafts): nothing to switch to
  if (!allFiles.some((file) => file.slug === homeSlug("en"))) return null

  const targetFor = (lang: SiteLang): FullSlug =>
    (lang === current ? slug : (twin ?? homeSlug(lang))) as FullSlug

  return (
    <nav class="lang-switch" aria-label={current === "vi" ? "Ngôn ngữ" : "Language"}>
      {SITE_LANGS.map((lang, i) => (
        <>
          {i > 0 && (
            <span class="lang-sep" aria-hidden="true">
              |
            </span>
          )}
          <a
            href={resolveRelative(slug, targetFor(lang))}
            lang={lang}
            hrefLang={lang}
            title={LANG_LABEL[lang]}
            aria-label={LANG_LABEL[lang]}
            aria-current={lang === current ? "true" : undefined}
            data-no-popover="true"
            class={lang === current ? "active" : undefined}
          >
            {lang.toUpperCase()}
          </a>
        </>
      ))}
    </nav>
  )
}

export default (() => LanguageSwitch) satisfies QuartzComponentConstructor
