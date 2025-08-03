import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

import GithubIcon from "@/assets/github-icon.svg"
import Image from "next/image"

export default function SignInPage() {
  return (
    <form action="" className="space-y-8">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input name="email" type="email" id="email" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input name="password" type="password" id="password" />

        <Link
          href="/forgot-password"
          className="text-foreground text-sm hover:underline"
        >
          Forgot your password?
        </Link>
      </div>

      <Button type="submit" className="w-full cursor-pointer">
        Sign-in with email
      </Button>

      <Button
        variant={"link"}
        size={"sm"}
        className="w-full cursor-pointer"
        asChild
      >
        <Link href={"/sign-up"}>Create a new account</Link>
      </Button>

      <Separator />

      <Button
        variant={"outline"}
        type="submit"
        className="w-full cursor-pointer"
      >
        <Image src={GithubIcon} alt="" className="mr-2 size-4 dark:invert" />
        Sign-in with Github
      </Button>
    </form>
  )
}
