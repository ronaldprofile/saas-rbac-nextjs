"use client"

import { AlertTriangle, Loader2 } from "lucide-react"
import { Label } from "@/components/ui/label"
import { signInWithEmailAndPasswordAction } from "./actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import Image from "next/image"

import GithubIcon from "@/assets/github-icon.svg"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { useFormState } from "@/hooks"
import { signInWithGithubAction } from "../actions"
import { useSearchParams } from "next/navigation"

export function SignInForm() {
  const searchParams = useSearchParams()
  const emailDefaultValue = searchParams.get("email") ?? ""

  const [formState, handleSubmit, isPending] = useFormState(
    signInWithEmailAndPasswordAction
  )

  const { errors, message, success } = formState

  const showAlert = success === false && message

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-8">
        {showAlert && (
          <Alert variant={"destructive"}>
            <AlertTriangle className="size-4" />
            <AlertTitle>Sign in failed!</AlertTitle>
            <AlertDescription>{message}</AlertDescription>
          </Alert>
        )}

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            name="email"
            type="email"
            id="email"
            defaultValue={emailDefaultValue}
          />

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
              {errors?.password.errors[0]}
            </p>
          )}

          <Link
            href="/forgot-password"
            className="text-foreground text-sm hover:underline"
          >
            Forgot your password?
          </Link>
        </div>

        <Button
          type="submit"
          className="w-full cursor-pointer"
          disabled={isPending}
        >
          {isPending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            "Sign-in with email"
          )}
        </Button>

        <Button
          variant={"link"}
          size={"sm"}
          className="w-full cursor-pointer"
          asChild
        >
          <Link href={"/sign-up"}>Create a new account</Link>
        </Button>
      </form>

      <Separator className="w-full" />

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
