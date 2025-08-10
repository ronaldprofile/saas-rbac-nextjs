import { useState, useTransition, type FormEvent } from "react"
import { requestFormReset } from "react-dom"

interface FormState {
  success: boolean
  message: string | null
  errors: Record<string, { errors: string[] }> | null | undefined
}

export function useFormState(
  action: (formData: FormData) => Promise<FormState>,
  onSuccess?: () => Promise<void> | void,
  initialState?: FormState
) {
  const [isPending, startTransition] = useTransition()

  const [formState, setFormState] = useState<FormState>(
    initialState ?? {
      success: false,
      message: null,
      errors: undefined,
    }
  )

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const form = e.currentTarget
    const formData = new FormData(form)

    startTransition(async () => {
      const state = await action(formData)

      if (state.success === true && onSuccess) {
        await onSuccess()
      }

      setFormState(state)
      requestFormReset(form)
    })
  }

  return [formState, handleSubmit, isPending] as const
}
