import type { Role } from "@saas/auth"
import { api } from "./http-client"

interface GetInvitesResponse {
  invites: {
    id: string
    email: string
    createdAt: string
    role: Role
    author: {
      id: string
      name: string | null
    } | null
  }[]
}

export async function getInvites(org: string) {
  const result = await api
    .get(`organizations/${org}/invites`, {
      next: {
        tags: [`invites-${org}`],
      },
    })
    .json<GetInvitesResponse>()

  return result
}
