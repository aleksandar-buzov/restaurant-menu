import cn from "@/utils/cn"
import type { ComponentProps } from "react"

interface LabelProps extends ComponentProps<"label"> {
  required?: boolean
}

const Label = ({ required, children, className, ...props }: LabelProps) => {
  return (
    <label className={cn("text-sm font-medium", className)} {...props}>
      {children}
      {required && (
        <span aria-hidden="true" className="ml-0.5 text-red-700">
          *
        </span>
      )}
    </label>
  )
}

export default Label
