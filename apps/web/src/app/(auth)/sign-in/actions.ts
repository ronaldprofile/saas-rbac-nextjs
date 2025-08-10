"use server"

import { acceptInvite, signInWithPassword } from "@/http"
import { HTTPError } from "ky"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { z } from "zod"

const signInSchema = z.object({
  email: z.email({
    error: "Provide a email address",
  }),
  password: z.string().min(1, { error: "Provide a password" }),
})

export async function signInWithEmailAndPasswordAction(formData: FormData) {
  const validation = signInSchema.safeParse(Object.fromEntries(formData))

  if (!validation.success) {
    const errors = z.treeifyError(validation.error).properties

    return { success: false, message: null, errors }
  }

  try {
    const { email, password } = validation.data

    const { token } = await signInWithPassword({
      email,
      password,
    })

    const cookiesStore = await cookies()
    cookiesStore.set("token", token, {
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })

    const inviteId = cookiesStore.get("inviteId")?.value
    if (inviteId) {
      try {
        await acceptInvite(inviteId)
        cookiesStore.delete("inviteId")
      } catch (error) {}
    }
  } catch (error) {
    if (error instanceof HTTPError) {
      const { message } = await error.response.json<{ message: string }>()
      return { success: false, message, errors: null }
    }

    return {
      success: false,
      message: "Unexpected error, try again in a few minutes.",
      errors: null,
    }
  }

  redirect("/")
}
