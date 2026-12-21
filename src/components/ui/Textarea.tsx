import cn from "@/utils/cn"
import type { ComponentProps } from "react"
import { fieldClasses } from "@/components/ui/fieldClasses"

type TextareaProps = ComponentProps<"textarea">

const Textarea = ({ className, ...props }: TextareaProps) => {
  return (
    <textarea
      className={cn(fieldClasses, "min-h-24 resize-y py-2.5", className)}
      {...props}
    />
  )
}

export default Textarea
