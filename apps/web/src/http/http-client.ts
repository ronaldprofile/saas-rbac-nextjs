import ky from "ky"
import { getCookie } from "cookies-next"
import { env } from "@saas/env"

async function getToken() {
  if (typeof window === "undefined") {
    const { cookies: serverCookies } = await import("next/headers")
    return getCookie("token", { cookies: serverCookies })
  }

  return getCookie("token")
}

export const api = ky.create({
  prefixUrl: env.NEXT_PUBLIC_API_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  hooks: {
    beforeRequest: [
      async (request) => {
        const token = await getToken()
        request.headers.set("Authorization", `Bearer ${token}`)
      },
    ],
  },
})
