import { api } from "./http-client"

export async function acceptInvite(inviteId: string) {
  await api.post(`invites/${inviteId}/accept`)
}
