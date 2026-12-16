import { useMenuContext } from "@/api/menuContext"

export const useCategories = () => {
  return { data: useMenuContext().categories }
}
