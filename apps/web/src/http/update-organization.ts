import { api } from "./http-client"

interface UpdateOrganizationRequest {
  orgSlug: string
  name: string
  domain: string | null
  shouldAttachUsersByDomain: boolean
}

export async function updateOrganization({
  orgSlug,
  domain,
  name,
  shouldAttachUsersByDomain,
}: UpdateOrganizationRequest) {
  await api.put(`organizations/${orgSlug}`, {
    json: { name, domain, shouldAttachUsersByDomain },
  })
}
