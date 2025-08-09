import { api } from "./http-client"

interface GetBillingResponse {
  billing: {
    seats: {
      amount: number
      unit: number
      price: number
    }
    projects: {
      amount: number
      unit: number
      price: number
    }
    total: number
  }
}

export async function getBilling(orgSlug: string) {
  const result = await api
    .get(`organizations/${orgSlug}/billing`)
    .json<GetBillingResponse>()

  return result
}
