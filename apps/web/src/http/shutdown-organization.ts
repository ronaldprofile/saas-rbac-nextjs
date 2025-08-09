import { api } from "./http-client"

export async function shutdownOrganization(orgSlug: string) {
  await api.delete(`organizations/${orgSlug}`)
}
