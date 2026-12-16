import { useMenuContext } from "@/api/menuContext"

export const useAllergens = () => {
  return { data: useMenuContext().allergens }
}
