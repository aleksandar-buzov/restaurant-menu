import Button from "@/components/ui/Button"
import { buttonVariants } from "@/components/ui/buttonVariants"
import Switch from "@/components/ui/Switch"
import type { Category, MenuItem } from "@/types/menu"
import formatPrice from "@/utils/formatPrice"
import { useTranslation } from "react-i18next"
import useContentTranslation from "@/hooks/useContentTranslation"
import { useSetMenuItemAvailability } from "@/api/menuItems"
import { Link } from "react-router"

interface MenuItemsTableProps {
  menuItems: MenuItem[]
  categories: Category[]
}

const MenuItemsTable = ({ menuItems, categories }: MenuItemsTableProps) => {
  const { t, i18n } = useTranslation()
  const translate = useContentTranslation()
  const { mutate } = useSetMenuItemAvailability()

  return (
    <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
      <table className="w-full text-sm">
        <thead className="bg-stone-50 text-left text-xs font-semibold tracking-wider text-stone-500 uppercase">
          <tr>
            <th className="px-4 py-3" scope="col">
              {t("admin.table.dish")}
            </th>
            <th className="px-4 py-3" scope="col">
              {t("admin.table.category")}
            </th>
            <th className="px-4 py-3" scope="col">
              {t("admin.table.price")}
            </th>
            <th className="px-4 py-3" scope="col">
              {t("admin.table.availability")}
            </th>
            <th className="px-4 py-3" scope="col">
              <span className="sr-only">{t("admin.table.actions")}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {menuItems.map((menuItem) => {
            const category = categories.find(
              (item) => item.id === menuItem.categoryId,
            )

            const { name } = translate(menuItem.translations)

            return (
              <tr key={menuItem.id} className="border-t border-stone-100">
                <td className="px-4 py-3 align-middle">
                  <div className="flex items-center gap-3">
                    {menuItem.imageUrl ? (
                      <img
                        src={menuItem.imageUrl}
                        alt=""
                        className="size-10 shrink-0 rounded-lg object-cover"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="size-10 shrink-0 rounded-lg bg-stone-200"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="font-medium text-stone-900">{name}</p>
                      {menuItem.isVegetarian && (
                        <p className="text-xs text-emerald-700">
                          {t("common.vegetarian")}
                        </p>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 align-middle">
                  {category && translate(category.translations).name}
                </td>
                <td className="px-4 py-3 align-middle">
                  {formatPrice(menuItem.priceCents, i18n.language)}
                </td>
                <td className="px-4 py-3 align-middle">
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={menuItem.isAvailable}
                      onClick={() =>
                        mutate({
                          id: menuItem.id,
                          isAvailable: !menuItem.isAvailable,
                        })
                      }
                      aria-label={t("admin.availabilityLabel", { name })}
                    />
                    {menuItem.isAvailable ? (
                      <span className="text-xs text-emerald-700">
                        {t("admin.available")}
                      </span>
                    ) : (
                      <span className="text-xs text-amber-700">
                        {t("admin.unavailable")}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 align-middle">
                  <div className="flex gap-4">
                    <Link
                      to={`/admin/items/${menuItem.id}/edit`}
                      className={buttonVariants({ variant: "link" })}
                    >
                      {t("admin.edit")}
                    </Link>
                    <Button variant="link" disabled className="text-red-700">
                      {t("admin.delete")}
                    </Button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default MenuItemsTable
