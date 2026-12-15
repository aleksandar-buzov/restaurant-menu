import MenuContext from "@/api/menuContext"
import {
  allergens as allergensList,
  categories as categoriesList,
  menuItems as menuItemsList,
} from "@/data/menu"
import { useState, type ReactNode } from "react"

const MenuProvider = ({ children }: { children: ReactNode }) => {
  const [allergens] = useState(allergensList)
  const [categories] = useState(categoriesList)
  const [menuItems] = useState(menuItemsList)

  return (
    <MenuContext value={{ allergens, categories, menuItems }}>
      {children}
    </MenuContext>
  )
}

export default MenuProvider
