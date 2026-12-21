import { useTranslation } from "react-i18next"
import cn from "@/utils/cn"

interface LanguageSwitcherProps {
  className?: string
}

const LanguageSwitcher = ({ className }: LanguageSwitcherProps) => {
  const { t, i18n } = useTranslation()
  const nextLanguage = i18n.resolvedLanguage === "bg" ? "en" : "bg"

  return (
    <button
      type="button"
      aria-label={t("common.switchLanguage")}
      onClick={() => i18n.changeLanguage(nextLanguage)}
      className={cn(
        "cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold tracking-wider transition-colors focus-visible:ring-2 focus-visible:outline-none",
        className,
      )}
    >
      {nextLanguage.toUpperCase()}
    </button>
  )
}

export default LanguageSwitcher
