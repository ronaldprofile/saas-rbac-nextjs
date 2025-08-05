"use server"

import { redirect } from "next/navigation"

export async function signInWithGithubAction() {
  const githubSignInURL = new URL("https://github.com/login/oauth/authorize")

  githubSignInURL.searchParams.set("client_id", "Ov23li4iJ6L52wgqRyFF")
  githubSignInURL.searchParams.set(
    "redirect_uri",
    "http://localhost:3000/api/auth/callback"
  )
  githubSignInURL.searchParams.set("scope", "user")

  redirect(githubSignInURL.toString())
}
