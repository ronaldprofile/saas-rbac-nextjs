import { getProfile } from "@/http"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export async function auth() {
  const cookieStore = await cookies()

  const token = cookieStore.get("token")

  if (!token) {
    redirect("/sign-in")
  }

  try {
    const { user } = await getProfile()
    return { user }
  } catch (error) {}

  redirect("/api/auth/sign-out")
}
