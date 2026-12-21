import cn from "@/utils/cn"
import type { ComponentProps } from "react"
import { fieldClasses } from "@/components/ui/fieldClasses"

type InputProps = ComponentProps<"input">

const Input = ({ className, ...props }: InputProps) => {
  return <input className={cn(fieldClasses, "h-11", className)} {...props} />
}

export default Input
