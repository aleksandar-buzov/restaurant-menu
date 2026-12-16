import cn from "@/utils/cn"
import type { ComponentProps } from "react"

interface SwitchProps extends ComponentProps<"button"> {
  checked: boolean
}

const Switch = ({
  checked,
  className,
  type = "button",
  ...props
}: SwitchProps) => {
  return (
    <button
      type={type}
      role="switch"
      aria-checked={checked}
      className={cn(
        "inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full bg-stone-300 transition-colors focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-checked:bg-emerald-700",
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          "size-5 rounded-full bg-white shadow-sm transition-transform",
          checked ? "translate-x-5" : "translate-x-0.5",
        )}
      />
    </button>
  )
}

export default Switch
