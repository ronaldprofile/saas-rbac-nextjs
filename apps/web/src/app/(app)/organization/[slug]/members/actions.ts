"use server"

import { getCurrentOrganization } from "@/auth/get-current-organization"
import { removeMember, updateMember } from "@/http"
import type { Role } from "@saas/auth"
import { revalidateTag } from "next/cache"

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
