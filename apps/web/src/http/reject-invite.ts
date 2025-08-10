import { api } from "./http-client"

interface RejectInviteRequest {
  inviteId: string
}

export async function rejectInvite({ inviteId }: RejectInviteRequest) {
  await api.delete(`/invites/${inviteId}/reject`)
}
