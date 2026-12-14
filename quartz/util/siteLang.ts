// Two-language site: Vietnamese is the primary language and lives at the root, English lives
// under `en/`. A Vietnamese page `X` and its English twin `en/X` are paired by path alone,
// so adding a translation is just adding a file with the same name inside `content/en/`.
// A page can also pick its language with `lang: en` or `lang: vi` in its frontmatter.
import type { ValidLocale } from "../i18n"

export type SiteLang = "vi" | "en"

export const SITE_LANGS: SiteLang[] = ["vi", "en"]

export const LANG_LOCALE: Record<SiteLang, ValidLocale> = {
  vi: "vi-VN",
  en: "en-US",
}

export const LANG_LABEL: Record<SiteLang, string> = {
  vi: "Tiếng Việt",
  en: "English",
}

const EN_PREFIX = "en/"

export function slugLang(slug: string | undefined, frontmatterLang?: unknown): SiteLang {
  if (typeof frontmatterLang === "string") {
    const code = frontmatterLang.toLowerCase().split("-")[0]
    if (code === "en" || code === "vi") return code
  }
  if (slug === "en" || slug?.startsWith(EN_PREFIX)) return "en"
  return "vi"
}

/** The slug the same page would have in the other language (it may not exist). */
export function counterpartSlug(slug: string): string {
  if (slug === "en") return "index"
  if (slug.startsWith(EN_PREFIX)) return slug.slice(EN_PREFIX.length)
  return EN_PREFIX + slug
}

export function homeSlug(lang: SiteLang): string {
  return lang === "en" ? "en/index" : "index"
}

/** The twin of `slug` in the other language, only when such a page exists. */
export function existingCounterpart(
  slug: string,
  allFiles: { slug?: string }[] | undefined,
): string | undefined {
  const target = counterpartSlug(slug)
  return allFiles?.some((file) => file.slug === target) ? target : undefined
}
