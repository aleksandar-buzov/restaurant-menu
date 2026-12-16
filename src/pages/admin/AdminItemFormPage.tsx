import { buttonVariants } from "@/components/ui/buttonVariants"
import { useTranslation } from "react-i18next"
import { Link, useParams } from "react-router"

const AdminItemFormPage = () => {
  const { t } = useTranslation()
  const { id } = useParams()
  const isEditMode = id !== undefined

  return (
    <div>
      <Link to="/admin/items" className={buttonVariants({ variant: "link" })}>
        <span aria-hidden="true">←</span> {t("admin.backToItems")}
      </Link>
      <h1 className="font-serif text-2xl font-semibold lg:text-3xl">
        {isEditMode ? t("admin.editItemTitle") : t("admin.newItemTitle")}
      </h1>
    </div>
  )
}

export default AdminItemFormPage
