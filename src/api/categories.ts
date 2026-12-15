import { useMenuContext } from "@/api/menuContext"

export const useCategories = () => {
  return useMenuContext().categories
}
