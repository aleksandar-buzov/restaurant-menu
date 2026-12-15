// TODO: remove when menu data comes from the API

import type { Allergen, Category, MenuItem } from "@/types/menu"

export const allergens: Allergen[] = [
  {
    id: 1,
    translations: [
      { locale: "bg", name: "Глутен" },
      { locale: "en", name: "Gluten" },
    ],
  },
  {
    id: 2,
    translations: [
      { locale: "bg", name: "Мляко" },
      { locale: "en", name: "Milk" },
    ],
  },
  {
    id: 3,
    translations: [
      { locale: "bg", name: "Яйца" },
      { locale: "en", name: "Eggs" },
    ],
  },
  {
    id: 4,
    translations: [
      { locale: "bg", name: "Ядки" },
      { locale: "en", name: "Nuts" },
    ],
  },
  {
    id: 5,
    translations: [
      { locale: "bg", name: "Риба" },
      { locale: "en", name: "Fish" },
    ],
  },
  {
    id: 6,
    translations: [
      { locale: "bg", name: "Горчица" },
      { locale: "en", name: "Mustard" },
    ],
  },
]

export const categories: Category[] = [
  {
    id: 3,
    position: 3,
    translations: [
      { locale: "bg", name: "Десерти" },
      { locale: "en", name: "Desserts" },
    ],
  },
  {
    id: 1,
    position: 1,
    translations: [
      { locale: "bg", name: "Салати" },
      { locale: "en", name: "Salads" },
    ],
  },
  {
    id: 5,
    position: 0,
    translations: [
      { locale: "bg", name: "Супи" },
      { locale: "en", name: "Soups" },
    ],
  },
  {
    id: 4,
    position: 4,
    translations: [
      { locale: "bg", name: "Напитки" },
      { locale: "en", name: "Drinks" },
    ],
  },
  {
    id: 2,
    position: 2,
    translations: [
      { locale: "bg", name: "Основни" },
      { locale: "en", name: "Mains" },
    ],
  },
]

export const menuItems: MenuItem[] = [
  {
    id: 1,
    priceCents: 690,
    imageUrl: null,
    isAvailable: true,
    isVegetarian: true,
    categoryId: 1,
    allergenIds: [2],
    translations: [
      {
        locale: "bg",
        name: "Шопска салата",
        description:
          "Домати, краставици, печени чушки, лук и настъргано сирене.",
      },
      {
        locale: "en",
        name: "Shopska salad",
        description:
          "Tomatoes, cucumbers, roasted peppers, onion and grated white cheese.",
      },
    ],
  },
  {
    id: 2,
    priceCents: 950,
    imageUrl: null,
    isAvailable: true,
    isVegetarian: false,
    categoryId: 1,
    allergenIds: [1, 2, 3],
    translations: [
      {
        locale: "bg",
        name: "Цезар с пиле",
        description:
          "Айсберг, пилешко филе на скара, крутони, пармезан и дресинг.",
      },
      {
        locale: "en",
        name: "Chicken Caesar",
        description:
          "Iceberg lettuce, grilled chicken, croutons, parmesan and dressing.",
      },
    ],
  },
  {
    id: 3,
    priceCents: 880,
    imageUrl: null,
    isAvailable: true,
    isVegetarian: true,
    categoryId: 1,
    allergenIds: [],
    translations: [
      {
        locale: "bg",
        name: "Салата с киноа и авокадо",
        description: "Киноа, авокадо, чери домати, рукола и лимонов дресинг.",
      },
      {
        locale: "en",
        name: "Quinoa and avocado salad",
        description:
          "Quinoa, avocado, cherry tomatoes, rocket and lemon dressing.",
      },
    ],
  },
  {
    id: 4,
    priceCents: 1180,
    imageUrl: null,
    isAvailable: true,
    isVegetarian: true,
    categoryId: 2,
    allergenIds: [2],
    translations: [
      {
        locale: "bg",
        name: "Ризото с горски гъби",
        description: "Ориз арборио, микс гъби, пармезан и масло с мащерка.",
      },
      {
        locale: "en",
        name: "Wild mushroom risotto",
        description:
          "Arborio rice, mixed mushrooms, parmesan and thyme butter.",
      },
    ],
  },
  {
    id: 5,
    priceCents: 1240,
    imageUrl: null,
    isAvailable: true,
    isVegetarian: false,
    categoryId: 2,
    allergenIds: [2],
    translations: [
      {
        locale: "bg",
        name: "Пилешко филе на скара",
        description: "С картофено пюре и сос от печени чушки.",
      },
      {
        locale: "en",
        name: "Grilled chicken breast",
        description: "With mashed potatoes and roasted pepper sauce.",
      },
    ],
  },
  {
    id: 6,
    priceCents: 1490,
    imageUrl: null,
    isAvailable: false,
    isVegetarian: false,
    categoryId: 2,
    allergenIds: [6],
    translations: [
      {
        locale: "bg",
        name: "Свински ребра BBQ",
        description: "Бавно печени ребра с барбекю сос и коулслоу.",
      },
      {
        locale: "en",
        name: "BBQ pork ribs",
        description: "Slow-roasted ribs with barbecue sauce and coleslaw.",
      },
    ],
  },
  {
    id: 7,
    priceCents: 1150,
    imageUrl: null,
    isAvailable: true,
    isVegetarian: false,
    categoryId: 2,
    allergenIds: [1, 2],
    translations: [
      {
        locale: "bg",
        name: "Паста болонезе",
        description:
          "Спагети с бавно готвен сос от телешко и домати, пармезан.",
      },
      {
        locale: "en",
        name: "Spaghetti bolognese",
        description:
          "Spaghetti with slow-cooked beef and tomato sauce, parmesan.",
      },
    ],
  },
  {
    id: 8,
    priceCents: 1890,
    imageUrl: null,
    isAvailable: true,
    isVegetarian: false,
    categoryId: 2,
    allergenIds: [5],
    translations: [
      {
        locale: "bg",
        name: "Сьомга на скара",
        description: "Филе от сьомга със задушени зеленчуци и лимонов сос.",
      },
      {
        locale: "en",
        name: "Grilled salmon",
        description: "Salmon fillet with steamed vegetables and lemon sauce.",
      },
    ],
  },
  {
    id: 9,
    priceCents: 650,
    imageUrl: null,
    isAvailable: true,
    isVegetarian: true,
    categoryId: 3,
    allergenIds: [1, 2, 3],
    translations: [
      {
        locale: "bg",
        name: "Шоколадово суфле",
        description: "С течен център и топка ванилов сладолед.",
      },
      {
        locale: "en",
        name: "Chocolate soufflé",
        description: "With a molten centre and a scoop of vanilla ice cream.",
      },
    ],
  },
  {
    id: 10,
    priceCents: 550,
    imageUrl: null,
    isAvailable: true,
    isVegetarian: true,
    categoryId: 3,
    allergenIds: [1, 2, 3, 4],
    translations: [
      {
        locale: "bg",
        name: "Палачинка с орехи и мед",
        description: "Тънка палачинка с печени орехи и пчелен мед.",
      },
      {
        locale: "en",
        name: "Pancake with walnuts and honey",
        description: "Thin pancake with roasted walnuts and honey.",
      },
    ],
  },
  {
    id: 11,
    priceCents: 420,
    imageUrl: null,
    isAvailable: true,
    isVegetarian: true,
    categoryId: 4,
    allergenIds: [],
    translations: [
      {
        locale: "bg",
        name: "Лимонада с мента",
        description: "Домашна лимонада с прясна мента, 400 мл.",
      },
      {
        locale: "en",
        name: "Mint lemonade",
        description: "Homemade lemonade with fresh mint, 400 ml.",
      },
    ],
  },
  {
    id: 12,
    priceCents: 250,
    imageUrl: null,
    isAvailable: true,
    isVegetarian: true,
    categoryId: 4,
    allergenIds: [],
    translations: [
      {
        locale: "bg",
        name: "Еспресо",
        description: "Двойно еспресо от 100% арабика.",
      },
      {
        locale: "en",
        name: "Espresso",
        description: "Double espresso, 100% arabica.",
      },
    ],
  },
]
