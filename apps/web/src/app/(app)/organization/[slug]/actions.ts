"use server"

import { getCurrentOrganization } from "@/auth/get-current-organization"
import { createOrganization, updateOrganization } from "@/http"
import { HTTPError } from "ky"
import { revalidateTag } from "next/cache"
import { z } from "zod"

const organizationSchema = z
  .object({
    name: z.string().min(4, {
      error: "Please includes at least 4 characters",
    }),
    domain: z
      .string()
      .nullable()
      .refine(
        (value) => {
          if (value) {
            const domainRegex =
              /^[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/
            return domainRegex.test(value)
          }

          return true
        },
        {
          error: "Please, enter a valid domain",
        }
      ),
    shouldAttachUsersByDomain: z
      .union([z.literal("on"), z.literal("off"), z.boolean()])
      .transform((value) => value === true || value === "on")
      .default(false),
  })
  .refine(
    (data) => {
      if (data.shouldAttachUsersByDomain === true && !data.domain) return false
      return true
    },
    {
      error: "Domain is required when auto-join is enabled",
      path: ["domain"],
    }
  )

export type OrganizationSchema = z.infer<typeof organizationSchema>

export async function createOrganizationAction(formData: FormData) {
  const validation = organizationSchema.safeParse(Object.fromEntries(formData))

  if (!validation.success) {
    const errors = z.treeifyError(validation.error).properties

    return { success: false, message: null, errors }
  }

  try {
    const { name, domain, shouldAttachUsersByDomain } = validation.data

    await createOrganization({
      domain,
      name,
      shouldAttachUsersByDomain,
    })

    revalidateTag("organizations")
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
    message: "Successfully saved organization",
    errors: null,
  }
}

export async function updateOrganizationAction(formData: FormData) {
  const validation = organizationSchema.safeParse(Object.fromEntries(formData))

  if (!validation.success) {
    const errors = z.treeifyError(validation.error).properties

    return { success: false, message: null, errors }
  }

  try {
    const { name, domain, shouldAttachUsersByDomain } = validation.data

    const currentOrg = await getCurrentOrganization()

    await updateOrganization({
      orgSlug: currentOrg!,
      domain,
      name,
      shouldAttachUsersByDomain,
    })

    revalidateTag("organizations")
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
    message: "Successfully saved organization",
    errors: null,
  }
}
