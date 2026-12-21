import { zodResolver } from "@hookform/resolvers/zod"
import { menuItemFormSchema } from "@/features/admin/menuItemFormSchema"
import { useFieldArray, useForm } from "react-hook-form"
import type { MenuItemFormValues } from "@/features/admin/menuItemFormSchema"
import { useTranslation } from "react-i18next"
import { useState } from "react"
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import Textarea from "@/components/ui/Textarea"
import Select from "@/components/ui/Select"
import FormField from "@/components/ui/FormField"
import useContentTranslation from "@/hooks/useContentTranslation"
import { useAllergens } from "@/api/allergens"
import Tab from "@/components/ui/Tab"
import Checkbox from "@/components/ui/Checkbox"
import { Link } from "react-router"
import { buttonVariants } from "@/components/ui/buttonVariants"
import cn from "@/utils/cn"

const MenuItemForm = () => {
  const LANGUAGE_NAMES = { bg: "Български", en: "English" } as const
  const { t } = useTranslation()
  const translate = useContentTranslation()
  const { data: allergens } = useAllergens()
  const [activeIndex, setActiveIndex] = useState(0)
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<MenuItemFormValues>({
    resolver: zodResolver(menuItemFormSchema),
    defaultValues: {
      translations: [
        { locale: "bg", name: "", description: "" },
        { locale: "en", name: "", description: "" },
      ],
      categoryId: undefined,
      price: 0,
      allergenIds: [],
      isVegetarian: false,
      isAvailable: true,
      imageUrl: "",
    },
  })
  const { fields } = useFieldArray({
    control,
    name: "translations",
  })

  return (
    <form
      className="flex max-w-3xl flex-col gap-5 rounded-2xl border border-stone-200 bg-white p-6 lg:p-7"
      onSubmit={handleSubmit((values) => console.log(values))}
    >
      <div className="flex flex-col gap-5 rounded-xl border border-stone-200 bg-stone-50 p-4">
        <div
          role="tablist"
          aria-label={t("admin.form.languageTabs")}
          className="flex border-b border-stone-200"
        >
          {fields.map((field, index) => {
            return (
              <Tab
                key={field.id}
                selected={index === activeIndex}
                onClick={() => setActiveIndex(index)}
              >
                {LANGUAGE_NAMES[field.locale]}
              </Tab>
            )
          })}
        </div>

        <FormField
          label={t("admin.form.name")}
          htmlFor="name"
          required
          error={t(errors?.translations?.[activeIndex]?.name?.message ?? "")}
        >
          <Input
            {...register(`translations.${activeIndex}.name`)}
            id="name"
          ></Input>
        </FormField>

        <FormField label={t("admin.form.description")} htmlFor="description">
          <Textarea
            id="description"
            {...register(`translations.${activeIndex}.description`)}
          ></Textarea>
        </FormField>

        <p className="text-sm text-stone-500">
          {t("admin.form.translationsHint")}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label={t("admin.form.category")} htmlFor="category" required>
          <Select name="category" id="category"></Select>
        </FormField>

        <FormField
          label={t("admin.form.price")}
          htmlFor="price"
          required
          error={t(errors?.price?.message ?? "")}
        >
          <Input id="price" aria-describedby="price-error"></Input>
        </FormField>
      </div>

      <fieldset className="flex flex-col gap-2.5">
        <legend className="mb-2.5 text-sm font-medium">
          {t("admin.form.allergens")}
        </legend>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {allergens.map((allergen) => {
            return (
              <label
                key={allergen.id}
                className="flex items-center gap-2 text-sm"
              >
                <Checkbox value={allergen.id} />
                {translate(allergen.translations).name}
              </label>
            )
          })}
        </div>
      </fieldset>
      <div></div>

      <FormField
        label={t("admin.form.imageUrl")}
        htmlFor="image-url"
        hint={t("admin.form.imageUrlHint")}
      >
        <Input
          id="image-url"
          {...register("imageUrl")}
          placeholder="https://..."
        ></Input>
      </FormField>

      <div className="flex justify-end gap-3 border-t border-stone-100 border-stone-200 pt-4">
        <Link
          to={"/admin/items"}
          className={cn(buttonVariants({ variant: "secondary" }))}
        >
          {t("admin.form.cancel")}
        </Link>
        <Button type="submit">{t("admin.form.save")}</Button>
      </div>
    </form>
  )
}

export default MenuItemForm
