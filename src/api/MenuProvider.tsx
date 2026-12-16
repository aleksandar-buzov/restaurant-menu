import MenuContext from "@/api/menuContext"
import {
  allergens as allergensList,
  categories as categoriesList,
  menuItems as menuItemsList,
} from "@/data/menu"
import type { MenuItemAvailabilityUpdate } from "@/types/menu"
import { useState, type ReactNode } from "react"

const MenuProvider = ({ children }: { children: ReactNode }) => {
  const [allergens] = useState(allergensList)
  const [categories] = useState(categoriesList)
  const [menuItems, setMenuItems] = useState(menuItemsList)

  const setMenuItemAvailability = ({
    id,
    isAvailable,
  }: MenuItemAvailabilityUpdate) => {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isAvailable } : item)),
    )
  }

  return (
    <MenuContext
      value={{ allergens, categories, menuItems, setMenuItemAvailability }}
    >
      {children}
    </MenuContext>
  )
}

export default MenuProvider
