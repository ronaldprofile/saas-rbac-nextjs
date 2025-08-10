import { api } from "./http-client"

interface GetProjectsResponse {
  projects: Array<{
    id: string
    description: string
    name: string
    slug: string
    avatarUrl: string | null
    organizationId: string
    ownerId: string
    createdAt: Date
    owner: {
      id: string
      name: string | null
      avatarUrl: string | null
    }
  }>
}

export async function getProjects(org: string) {
  const result = await api
    .get(`organizations/${org}/projects`, {
      next: {
        tags: [`projects-${org}`],
      },
    })
    .json<GetProjectsResponse>()

  return result
}
