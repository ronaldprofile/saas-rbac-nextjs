import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

import GithubIcon from "@/assets/github-icon.svg"
import Image from "next/image"
import Link from "next/link"

export default function SignUpPage() {
  return (
    <form action="" className="space-y-8">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input name="name" type="name" id="name" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input name="email" type="email" id="email" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input name="password" type="password" id="password" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirm_password">Confirm password</Label>
        <Input
          name="confirm_password"
          type="confirm_password"
          id="confirm_password"
        />
      </div>

      <Button type="submit" className="w-full cursor-pointer">
        Create account
      </Button>

      <Button
        variant={"link"}
        size={"sm"}
        className="w-full cursor-pointer"
        asChild
      >
        <Link href={"/sign-in"}>Already registered? Sign in</Link>
      </Button>

      <Separator />

      <Button
        variant={"outline"}
        type="submit"
        className="w-full cursor-pointer"
      >
        <Image src={GithubIcon} alt="" className="mr-2 size-4 dark:invert" />
        Sign-up with Github
      </Button>
    </form>
  )
}
