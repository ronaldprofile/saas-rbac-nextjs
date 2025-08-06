import { getMembership } from "@/http"
import { getCurrentOrganization } from "./get-current-organization"
import { defineAbilityFor } from "@saas/auth"

export async function getCurrentMembership() {
  const org = await getCurrentOrganization()

  if (!org) return null

  const { membership } = await getMembership(org)
  return membership
}

export async function ability() {
  const membership = await getCurrentMembership()

  if (!membership) return null

  const ability = defineAbilityFor({
    id: membership.userId,
    role: membership.role,
  })

  return ability
}
