import { useState } from "react"
import { useTranslation } from "react-i18next"
import MenuHeader from "@/features/menu/components/MenuHeader"
import CategorySection from "@/features/menu/components/CategorySection"
import MenuFilters from "@/features/menu/components/MenuFilters"
import CategoryTabs from "@/features/menu/components/CategoryTabs"
import groupItemsByCategory from "@/features/menu/utils/groupItemsByCategory"
import filterMenuItems from "@/features/menu/utils/filterMenuItems"
import useDebounce from "@/hooks/useDebounce"
import { DEFAULT_FILTERS, type MenuFilterState } from "@/features/menu/types"
import { useCategories } from "@/api/categories"
import { useMenuItems } from "@/api/menuItems"

const MenuPage = () => {
  const { t, i18n } = useTranslation()
  const { data: categories } = useCategories()
  const { data: menuItems } = useMenuItems()
  const [filters, setFilters] = useState<MenuFilterState>(DEFAULT_FILTERS)
  const [searchField, setSearchField] = useState("")
  const debouncedSearch = useDebounce(searchField)
  const search = debouncedSearch.trim()

  const hasAvailableItems = menuItems.some((item) => item.isAvailable)
  const hasActiveFilters =
    Object.values(filters).some((filter) => filter) || !!search

  const toggleFilter = (key: keyof MenuFilterState) => {
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS)
    setSearchField("")
  }

  const filteredMenuItems = filterMenuItems(
    menuItems,
    filters,
    search,
    i18n.resolvedLanguage,
  )

  const groups = groupItemsByCategory(categories, filteredMenuItems)
  const filteredCategories = [...groups].map((item) => item.category)

  return (
    <>
      <MenuHeader searchField={searchField} onSearchChange={setSearchField} />

      <CategoryTabs categories={filteredCategories} />

      <MenuFilters
        hasActiveFilters={hasActiveFilters}
        filters={filters}
        onToggle={toggleFilter}
        onResetFilters={resetFilters}
      />

      <main className="mx-auto max-w-6xl space-y-8 px-5 py-6 lg:px-6 lg:py-8">
        {groups.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center text-stone-600">
            {hasAvailableItems
              ? t("menu.empty.noMatches")
              : t("menu.empty.noItems")}
          </p>
        ) : (
          groups.map(({ category, items }) => (
            <CategorySection
              key={category.id}
              category={category}
              menuItems={items}
            />
          ))
        )}
      </main>
    </>
  )
}

export default MenuPage
