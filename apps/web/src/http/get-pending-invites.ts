import type { Role } from "@saas/auth"
import { api } from "./http-client"

interface GetPendingInvitesResponse {
  invites: {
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
    } | null
  }[]
}

export async function getPendingInvites() {
  const result = await api
    .get(`pending-invites`, {
      next: {
        tags: [`pending-invites`],
      },
    })
    .json<GetPendingInvitesResponse>()

  return result
}
