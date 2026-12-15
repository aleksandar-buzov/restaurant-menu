import { useTranslation } from "react-i18next"
import getTranslation from "@/utils/getTranslation"

const useContentTranslation = () => {
  const { i18n } = useTranslation()

  return <T extends { locale: string }>(translations: T[]) =>
    getTranslation(translations, i18n.resolvedLanguage)
}

export default useContentTranslation
