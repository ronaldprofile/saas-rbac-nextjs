"use server"

import { getCurrentOrganization } from "@/auth/get-current-organization"
import { createProject } from "@/http"
import { HTTPError } from "ky"
import { z } from "zod"

const projectSchema = z.object({
  name: z.string().min(4, {
    error: "Please includes at least 4 characters",
  }),
  description: z.string(),
})

export async function projectAction(formData: FormData) {
  const validation = projectSchema.safeParse(Object.fromEntries(formData))

  if (!validation.success) {
    const errors = z.treeifyError(validation.error).properties

    return { success: false, message: null, errors }
  }

  try {
    const { name, description } = validation.data

    const orgSlug = await getCurrentOrganization()

    await createProject({
      name,
      description,
      orgSlug: orgSlug!,
    })
  } catch (error) {
    if (error instanceof HTTPError) {
      const { message } = await error.response.json<{ message: string }>()
      return { success: false, message, errors: null }
    }

    return {
      success: false,
      message: "Unexpected error, try again in a few minutes.",
      errors: null,
    }
  }

  return {
    success: true,
    message: "Successfully saved project",
    errors: null,
  }
}
