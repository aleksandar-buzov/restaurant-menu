const DEFAULT_LOCALE = "bg"

const getTranslation = <T extends { locale: string }>(
  translations: T[],
  locale = DEFAULT_LOCALE,
): T =>
  translations.find((translation) => translation.locale === locale) ??
  translations.find((translation) => translation.locale === DEFAULT_LOCALE) ??
  translations[0]

export default getTranslation
