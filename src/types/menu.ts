export interface AllergenTranslation {
  locale: string
  name: string
}

export interface Allergen {
  id: number
  translations: AllergenTranslation[]
}

export interface CategoryTranslation {
  locale: string
  name: string
}

export interface Category {
  id: number
  position: number
  translations: CategoryTranslation[]
}

export interface MenuItemTranslation {
  locale: string
  name: string
  description: string
}

export interface MenuItem {
  id: number
  priceCents: number
  imageUrl: string | null
  isAvailable: boolean
  isVegetarian: boolean
  categoryId: number
  allergenIds: number[]
  translations: MenuItemTranslation[]
}

export interface MenuItemAvailabilityUpdate {
  id: number
  isAvailable: boolean
}
