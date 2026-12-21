import cn from "@/utils/cn"
import type { ComponentProps } from "react"

interface TabProps extends ComponentProps<"button"> {
  selected: boolean
}

const Tab = ({ className, type = "button", selected, ...props }: TabProps) => {
  return (
    <button
      role="tab"
      type={type}
      aria-selected={selected}
      className={cn(
        "-mb-px h-9 cursor-pointer border-b-2 border-transparent px-3.5 text-sm font-medium text-stone-600 transition-colors hover:text-stone-900",
        "aria-selected:border-emerald-700 aria-selected:font-semibold aria-selected:text-emerald-800",
        "focus-visible:rounded-t-md focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:outline-none",
        className,
      )}
      {...props}
    />
  )
}

export default Tab
