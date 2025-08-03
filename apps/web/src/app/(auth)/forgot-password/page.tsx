import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"

export default function RecoverPasswordPage() {
  return (
    <form action="" className="space-y-8">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input name="email" type="email" id="email" />
      </div>

      <Button type="submit" className="w-full cursor-pointer">
        Recover password
      </Button>

      <Button
        variant={"link"}
        size={"sm"}
        className="w-full cursor-pointer"
        asChild
      >
        <Link href={"/sign-in"}>Sign in instead</Link>
      </Button>
    </form>
  )
}
