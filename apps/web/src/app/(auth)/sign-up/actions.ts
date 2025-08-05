"use server"

import { signUp as createAccount } from "@/http"
import { HTTPError } from "ky"
import { redirect } from "next/navigation"
import { z } from "zod"

const signUpSchema = z
  .object({
    email: z.email({
      error: "Provide a email address",
    }),
    name: z.string().refine((value) => value.split(" ").length > 1, {
      error: "Please, enter your full name",
    }),
    password: z
      .string()
      .min(6, { error: "Password should have at least 6 characters" }),
    confirm_password: z
      .string()
      .min(6, { error: "Password should have at least 6 characters" }),
  })
  .refine((data) => data.password === data.confirm_password, {
    error: "Password confirm does not match",
    path: ["confirm_password"],
  })

export async function signUpAction(formData: FormData) {
  const validation = signUpSchema.safeParse(Object.fromEntries(formData))

  if (!validation.success) {
    const errors = z.treeifyError(validation.error).properties

    return { success: false, message: null, errors }
  }

  try {
    const { email, password, name } = validation.data

    await createAccount({
      email,
      password,
      name,
    })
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

  redirect("/sign-in")
}
