import cn from "@/utils/cn"
import type { ComponentProps } from "react"

type CheckboxProps = Omit<ComponentProps<"input">, "type">

const Checkbox = ({ className, ...props }: CheckboxProps) => {
  return (
    <input
      type="checkbox"
      className={cn("size-4 accent-emerald-700", className)}
      {...props}
    />
  )
}

export default Checkbox
