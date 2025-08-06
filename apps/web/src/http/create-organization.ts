import { api } from "./http-client"

interface CreateOrganizationRequest {
  name: string
  domain: string | null
  shouldAttachUsersByDomain: boolean
}

type CreateOrganizationResponse = {
  organizationId: string
}

export async function createOrganization({
  domain,
  name,
  shouldAttachUsersByDomain,
}: CreateOrganizationRequest): Promise<CreateOrganizationResponse> {
  const result = await api
    .post("organizations", {
      json: { name, domain, shouldAttachUsersByDomain },
    })
    .json<CreateOrganizationResponse>()

  return result
}
