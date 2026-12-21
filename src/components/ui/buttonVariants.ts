import { cva } from "class-variance-authority"

export const buttonVariants = cva(
  "cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-emerald-700 text-white hover:bg-emerald-800",
        secondary:
          "border border-stone-300 bg-white text-stone-700 hover:bg-stone-50",
        danger: "bg-red-700 text-white hover:bg-red-800",
        link: "text-emerald-800 underline-offset-4 hover:underline",
        linkDanger: "text-red-700 underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-11 px-5 text-sm",
      },
    },
    compoundVariants: [
      { variant: ["link", "linkDanger"], class: "h-auto px-0" },
    ],
    defaultVariants: { variant: "primary", size: "md" },
  },
)
