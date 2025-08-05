import ky from "ky"
import { getCookie } from "cookies-next"

async function getToken() {
  if (typeof window === "undefined") {
    const { cookies: serverCookies } = await import("next/headers")
    return getCookie("token", { cookies: serverCookies })
  }

  return getCookie("token")
}

export const api = ky.create({
  prefixUrl: "http://localhost:3333",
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
