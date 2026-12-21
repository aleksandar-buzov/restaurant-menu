import { buttonVariants } from "@/components/ui/buttonVariants"
import MenuItemForm from "@/features/admin/components/MenuItemForm"
import cn from "@/utils/cn"
import { useTranslation } from "react-i18next"
import { Link, useParams } from "react-router"

const AdminItemFormPage = () => {
  const { t } = useTranslation()
  const { id } = useParams()
  const isEditMode = id !== undefined

  return (
    <div>
      <Link
        to="/admin/items"
        className={cn(buttonVariants({ variant: "link" }), "text-sm")}
      >
        <span aria-hidden="true">←</span> {t("admin.backToItems")}
      </Link>
      <h1 className="font-serif text-2xl font-semibold lg:text-3xl">
        {isEditMode ? t("admin.editItemTitle") : t("admin.newItemTitle")}
      </h1>
      <MenuItemForm />
    </div>
  )
}

export default AdminItemFormPage
