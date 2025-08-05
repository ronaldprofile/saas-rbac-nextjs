import { cookies } from "next/headers"

export async function isAuthenticated() {
  const cookieStore = await cookies()
  const hasToken = cookieStore.has("token")
  return hasToken
}
