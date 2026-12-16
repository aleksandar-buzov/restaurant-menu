import cn from "@/utils/cn"
import type { VariantProps } from "class-variance-authority"
import type { ComponentProps } from "react"
import { buttonVariants } from "@/components/ui/buttonVariants"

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
