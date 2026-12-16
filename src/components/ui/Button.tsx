import cn from "@/utils/cn"
import { cva, type VariantProps } from "class-variance-authority"
import type { ComponentProps } from "react"

const buttonVariants = cva(
  "cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-emerald-700 text-white hover:bg-emerald-800",
        secondary:
          "border border-stone-300 bg-white text-stone-700 hover:bg-stone-50",
        danger: "bg-red-700 text-white hover:bg-red-800",
        link: "h-auto px-0 underline-offset-4 hover:underline text-emerald-800",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-11 px-5 text-sm",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
)

interface ButtonProps
  extends ComponentProps<"button">, VariantProps<typeof buttonVariants> {}

const Button = ({
  className,
  type = "button",
  variant,
  size,
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export default Button
