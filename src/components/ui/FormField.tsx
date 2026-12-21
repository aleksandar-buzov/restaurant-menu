import type { ReactNode } from "react"
import Label from "@/components/ui/Label"

interface FormFieldProps {
  label: string
  htmlFor: string
  required?: boolean
  error?: string
  hint?: string
  children: ReactNode
}

const FormField = ({
  label,
  htmlFor,
  required,
  error,
  hint,
  children,
}: FormFieldProps) => {
  const errorId = `${htmlFor}-error`

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={htmlFor} required={required}>
        {label}
      </Label>
      {children}
      {hint && <p className="text-sm text-stone-500">{hint}</p>}
      {error && (
        <p id={errorId} className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
