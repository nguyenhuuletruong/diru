// Two-language site: English is the default language and lives at the root, Vietnamese lives
// under `vi/`. An English page `X` and its Vietnamese twin `vi/X` are paired by path alone,
// so adding a translation is just adding a file with the same name inside `content/vi/`.
// A page can also pick its language with `lang: en` or `lang: vi` in its frontmatter.
import type { ValidLocale } from "../i18n"

export type SiteLang = "vi" | "en"

export const SITE_LANGS: SiteLang[] = ["en", "vi"]

export const LANG_LOCALE: Record<SiteLang, ValidLocale> = {
  vi: "vi-VN",
  en: "en-US",
}

export const LANG_LABEL: Record<SiteLang, string> = {
  vi: "Tiếng Việt",
  en: "English",
}

const VI_PREFIX = "vi/"

export function slugLang(slug: string | undefined, frontmatterLang?: unknown): SiteLang {
  if (typeof frontmatterLang === "string") {
    const code = frontmatterLang.toLowerCase().split("-")[0]
    if (code === "en" || code === "vi") return code
  }
  if (slug === "vi" || slug?.startsWith(VI_PREFIX)) return "vi"
  return "en"
}

/** The slug the same page would have in the other language (it may not exist). */
export function counterpartSlug(slug: string): string {
  if (slug === "vi" || slug === "vi/index") return "index"
  if (slug.startsWith(VI_PREFIX)) return slug.slice(VI_PREFIX.length)
  if (slug === "index") return "vi/index"
  return VI_PREFIX + slug
}

export function homeSlug(lang: SiteLang): string {
  return lang === "vi" ? "vi/index" : "index"
}

/** The twin of `slug` in the other language, only when such a page exists. */
export function existingCounterpart(
  slug: string,
  allFiles: { slug?: string }[] | undefined,
): string | undefined {
  const target = counterpartSlug(slug)
  return allFiles?.some((file) => file.slug === target) ? target : undefined
}
