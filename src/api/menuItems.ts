import { useMenuContext } from "@/api/menuContext"

export const useMenuItems = () => {
  return useMenuContext().menuItems
}

export const useMenuItem = (id: number) => {
  return useMenuContext().menuItems.find((menuItem) => menuItem.id === id)
}
