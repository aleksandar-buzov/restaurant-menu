import type {
  Allergen,
  Category,
  MenuItem,
  MenuItemAvailabilityUpdate,
} from "@/types/menu"
import { createContext, useContext } from "react"

interface MenuContextValue {
  allergens: Allergen[]
  categories: Category[]
  menuItems: MenuItem[]
  setMenuItemAvailability: (update: MenuItemAvailabilityUpdate) => void
}

const MenuContext = createContext<MenuContextValue | null>(null)

export default MenuContext

export const useMenuContext = () => {
  const context = useContext(MenuContext)

  if (!context) {
    throw new Error("useMenuContext must be used within MenuProvider")
  }

  return context
}
