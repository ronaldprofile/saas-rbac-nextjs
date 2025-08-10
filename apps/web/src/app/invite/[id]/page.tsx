import { Separator } from "@/components/ui/separator"
import { acceptInvite, getInvite } from "@/http"
import { z } from "zod"
import dayjs from "dayjs"
import relativeTime from "dayjs/plugin/relativeTime"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { LogIn, LogOut } from "lucide-react"
import { redirect } from "next/navigation"
import { cookies } from "next/headers"
import { isAuthenticated } from "@/auth/is-authenticated"
import { auth } from "@/auth/get-user"
import Link from "next/link"
dayjs.extend(relativeTime)

const paramsSchema = z.object({
  id: z.uuid(),
})

export default async function InvitePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { success, data } = paramsSchema.safeParse(await params)

  if (!success) {
    return <p>Invite not found or expired.</p>
  }

  const { id } = data

  const { invite } = await getInvite(id)
  const isUserAuthenticated = await isAuthenticated()

  let currentUserEmail = null

  if (isUserAuthenticated) {
    const { user } = await auth()
    currentUserEmail = user.email
  }

  const authenticatedWithSameEmailFromInvite = currentUserEmail === invite.email

  async function signInFromInviteAction() {
    "use server"

    const cookieStore = await cookies()
    cookieStore.set("inviteId", id)

    redirect(`/sign-in?=email=${invite.email}`)
  }

  async function acceptInviteAction() {
    "use server"

    await acceptInvite(id)
    redirect("/")
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="flex w-full max-w-sm flex-col justify-center space-y-6">
        <div className="flex flex-col items-center space-y-4">
          <Avatar className="size-16">
            {invite.author?.avatarUrl && (
              <Image
                src={invite.author.avatarUrl}
                alt=""
                height={64}
                width={64}
              />
            )}
            <AvatarFallback />
          </Avatar>

          <p className="text-muted-foreground text-center leading-relaxed text-balance">
            <span className="text-foreground font-medium">
              {invite.author?.name ?? "Someone"}
            </span>{" "}
            invited you to join{" "}
            <span className="text-foreground font-medium">
              {invite.organization.name}
            </span>{" "}
            {dayjs(invite.createdAt).fromNow()}
          </p>
        </div>

        <Separator />

        {!isUserAuthenticated && (
          <form action={signInFromInviteAction}>
            <Button variant={"secondary"} className="w-full">
              <LogIn className="mr-2 size-4" />
              Sign in to accept invite
            </Button>
          </form>
        )}

        {authenticatedWithSameEmailFromInvite && (
          <form action={acceptInviteAction}>
            <Button variant={"secondary"} className="w-full">
              <LogIn className="mr-2 size-4" />
              Join {invite.organization.name}
            </Button>
          </form>
        )}

        {isUserAuthenticated && !authenticatedWithSameEmailFromInvite && (
          <div className="space-y-4">
            <p className="text-muted-foreground text-center text-sm leading-relaxed text-balance">
              This invite was sent to{" "}
              <span className="text-foreground font-medium">
                {invite.email}
              </span>{" "}
              but you are currently authenticated as{" "}
              <span className="text-foreground font-medium">
                {currentUserEmail}
              </span>
              .
            </p>

            <div className="space-y-2">
              <Button className="w-full" variant="secondary" asChild>
                <a href="/api/auth/sign-out">
                  <LogOut className="mr-2 size-4" />
                  Sign out from {currentUserEmail}
                </a>
              </Button>

              <Button className="w-full" variant="outline" asChild>
                <Link href="/">Back to dashboard</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
