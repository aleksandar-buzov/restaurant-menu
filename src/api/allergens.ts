import { useMenuContext } from "@/api/menuContext"

export const useAllergens = () => {
  return useMenuContext().allergens
}
