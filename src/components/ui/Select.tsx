import cn from "@/utils/cn"
import type { ComponentProps } from "react"
import { fieldClasses } from "@/components/ui/fieldClasses"

type SelectProps = ComponentProps<"select">

const Select = ({ className, ...props }: SelectProps) => {
  return (
    <select
      className={cn(fieldClasses, "h-11 cursor-pointer", className)}
      {...props}
    />
  )
}

export default Select
