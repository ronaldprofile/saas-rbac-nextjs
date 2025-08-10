import type { Role } from "@saas/auth"
import { api } from "./http-client"

interface GetInviteResponse {
  invite: {
    id: string
    email: string
    createdAt: string
    role: Role
    organization: {
      name: string
    }
    author: {
      id: string
      name: string | null
      avatarUrl: string | null
    } | null
  }
}

export async function getInvite(inviteId: string) {
  const result = await api.get(`invites/${inviteId}`).json<GetInviteResponse>()

  return result
}
