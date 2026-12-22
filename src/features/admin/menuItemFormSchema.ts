import { z } from "zod"

export const menuItemFormSchema = z.object({
  translations: z
    .array(
      z.object({
        locale: z.enum(["bg", "en"]),
        name: z.string().trim().min(1, "admin.form.errors.nameRequired"),
        description: z.string().trim(),
      }),
    )
    .refine(
      (translations) =>
        translations.some((translation) => translation.locale === "bg") &&
        translations.some((translation) => translation.locale === "en"),
      { message: "admin.form.errors.translationsRequired" },
    ),
  categoryId: z.number({ error: "admin.form.errors.categoryRequired" }),
  price: z
    .number({ error: "admin.form.errors.priceRequired" })
    .positive("admin.form.errors.pricePositive"),
  allergenIds: z.array(z.string()),
  isVegetarian: z.boolean(),
  isAvailable: z.boolean(),
  imageUrl: z.union([
    z.url("admin.form.errors.imageUrlInvalid"),
    z.literal(""),
  ]),
})

export type MenuItemFormValues = z.infer<typeof menuItemFormSchema>
