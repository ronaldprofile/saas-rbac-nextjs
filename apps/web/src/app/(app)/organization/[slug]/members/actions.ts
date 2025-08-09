"use server"

import { getCurrentOrganization } from "@/auth/get-current-organization"
import { removeMember } from "@/http"
import { revalidateTag } from "next/cache"

export async function removeMemberAction(memberId: string) {
  const currentOrg = await getCurrentOrganization()

  await removeMember({ memberId, orgSlug: currentOrg! })
  revalidateTag(`members-${currentOrg}`)
}
