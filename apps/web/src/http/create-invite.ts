import type { Role } from "@saas/auth"
import { api } from "./http-client"

interface CreateInviteRequest {
  email: string
  role: Role
  orgSlug: string
}

type CreateInviteResponse = {
  inviteId: string
}

export async function createInvite({
  email,
  role,
  orgSlug,
}: CreateInviteRequest): Promise<CreateInviteResponse> {
  const result = await api
    .post(`organizations/${orgSlug}/invites`, {
      json: { email, role },
    })
    .json<CreateInviteResponse>()

  return result
}
