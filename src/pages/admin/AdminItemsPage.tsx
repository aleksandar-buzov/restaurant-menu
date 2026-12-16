import { useTranslation } from "react-i18next"
import MenuItemsTable from "@/features/admin/components/MenuItemsTable"
import { buttonVariants } from "@/components/ui/buttonVariants"
import { useMenuItems } from "@/api/menuItems"
import { useCategories } from "@/api/categories"
import { Link } from "react-router"

const AdminItemsPage = () => {
  const { t } = useTranslation()
  const { data: menuItems } = useMenuItems()
  const { data: categories } = useCategories()
  const unavailableCount = menuItems.filter(
    (menuItem) => !menuItem.isAvailable,
  ).length

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-semibold lg:text-3xl">
            {t("admin.items")}
          </h1>
          <p className="text-sm text-stone-500">
            {`${t("admin.itemCount", { count: menuItems.length })} · ${t("admin.unavailableCount", { count: unavailableCount })}`}
          </p>
        </div>
        <Link to="/admin/items/new" className={buttonVariants()}>
          {t("admin.addItem")}
        </Link>
      </div>
      <MenuItemsTable menuItems={menuItems} categories={categories} />
    </div>
  )
}

export default AdminItemsPage
