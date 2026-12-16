import { useMenuContext } from "@/api/menuContext"

export const useMenuItems = () => {
  return { data: useMenuContext().menuItems }
}

export const useMenuItem = (id: number) => {
  return {
    data: useMenuContext().menuItems.find((menuItem) => menuItem.id === id),
  }
}

export const useSetMenuItemAvailability = () => {
  return { mutate: useMenuContext().setMenuItemAvailability }
}
