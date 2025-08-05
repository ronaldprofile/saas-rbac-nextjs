"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

import Link from "next/link"
import Image from "next/image"

import GithubIcon from "@/assets/github-icon.svg"
import { useFormState } from "@/hooks"
import { signUpAction } from "./actions"
import { signInWithGithubAction } from "../actions"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertTriangle, Loader2 } from "lucide-react"

export function SignUpForm() {
  const [formState, handleSubmit, isPending] = useFormState(signUpAction)

  const { errors, message, success } = formState
  const showAlert = success === false && message

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-8">
        {showAlert && (
          <Alert variant={"destructive"}>
            <AlertTriangle className="size-4" />
            <AlertTitle>Sign up failed!</AlertTitle>
            <AlertDescription>{message}</AlertDescription>
          </Alert>
        )}

        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input name="name" type="name" id="name" />

          {errors?.name && (
            <p className="text-sm text-red-500 dark:text-red-400">
              {errors?.name.errors[0]}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input name="email" type="email" id="email" />

          {errors?.email && (
            <p className="text-sm text-red-500 dark:text-red-400">
              {errors?.email.errors[0]}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input name="password" type="password" id="password" />

          {errors?.password && (
            <p className="text-sm text-red-500 dark:text-red-400">
              {errors?.name.errors[0]}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirm_password">Confirm password</Label>
          <Input
            name="confirm_password"
            type="password"
            id="confirm_password"
          />

          {errors?.confirm_password && (
            <p className="text-sm text-red-500 dark:text-red-400">
              {errors?.confirm_password.errors[0]}
            </p>
          )}
        </div>

        <Button
          type="submit"
          className="w-full cursor-pointer"
          disabled={isPending}
        >
          {isPending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            "Create account"
          )}
        </Button>

        <Button
          variant={"link"}
          size={"sm"}
          className="w-full cursor-pointer"
          asChild
        >
          <Link href={"/sign-in"}>Already registered? Sign in</Link>
        </Button>
      </form>

      <Separator />

      <form action={signInWithGithubAction}>
        <Button
          variant={"outline"}
          type="submit"
          className="w-full cursor-pointer"
        >
          <Image src={GithubIcon} alt="" className="mr-2 size-4 dark:invert" />
          Sign-in with Github
        </Button>
      </form>
    </div>
  )
}
