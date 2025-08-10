"use server"

import { getCurrentOrganization } from "@/auth/get-current-organization"
import { createInvite, removeMember, revokeInvite, updateMember } from "@/http"
import { roleSchema, type Role } from "@saas/auth"
import { revalidateTag } from "next/cache"

import { HTTPError } from "ky"
import { z } from "zod"

const inviteSchema = z.object({
  email: z.email({
    error: "Invalid email address",
  }),
  role: roleSchema,
})

export async function createInviteAction(formData: FormData) {
  const validation = inviteSchema.safeParse(Object.fromEntries(formData))

  if (!validation.success) {
    const errors = z.treeifyError(validation.error).properties

    return { success: false, message: null, errors }
  }

  try {
    const { email, role } = validation.data

    const orgSlug = await getCurrentOrganization()

    await createInvite({
      email,
      role,
      orgSlug: orgSlug!,
    })

    revalidateTag(`invites-${orgSlug}`)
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
    message: "Successfully created invite",
    errors: null,
  }
}

export async function removeMemberAction(memberId: string) {
  const currentOrg = await getCurrentOrganization()

  await removeMember({ memberId, orgSlug: currentOrg! })
  revalidateTag(`members-${currentOrg}`)
}

export async function updateMemberAction(memberId: string, role: Role) {
  const currentOrg = await getCurrentOrganization()

  await updateMember({ memberId, orgSlug: currentOrg!, role })
  revalidateTag(`members-${currentOrg}`)
}

export async function revokeInviteAction(inviteId: string) {
  const currentOrg = await getCurrentOrganization()

  await revokeInvite({ inviteId, orgSlug: currentOrg! })

  revalidateTag(`invites-${currentOrg}`)
}
