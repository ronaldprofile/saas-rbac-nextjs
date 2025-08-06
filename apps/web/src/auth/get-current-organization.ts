import { cookies } from "next/headers"

export async function getCurrentOrganization(): Promise<string | null> {
  const cookiesStore = await cookies()
  const org = cookiesStore.get("organization")?.value ?? null
  return org
}
