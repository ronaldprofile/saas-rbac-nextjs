import { acceptInvite, signInWithGithub } from "@/http"
import { cookies } from "next/headers"
import { NextResponse, type NextRequest } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const code = searchParams.get("code")

  if (!code) {
    return NextResponse.json(
      { message: "Github Oauth code was not found" },
      { status: 400 }
    )
  }

  const cookieStore = await cookies()

  const { token } = await signInWithGithub({ code })

  cookieStore.set("token", token, {
    maxAge: 60 * 60 * 24 * 7, // 7 days
  })

  const inviteId = cookieStore.get("inviteId")?.value
  if (inviteId) {
    try {
      await acceptInvite(inviteId)
      cookieStore.delete("inviteId")
    } catch (error) {}
  }

  const redirectUrl = request.nextUrl.clone()
  redirectUrl.pathname = "/"

  redirectUrl.search = ""

  return NextResponse.redirect(redirectUrl)
}
