import { Separator } from "@/components/ui/separator"
import { getInvite } from "@/http"
import { z } from "zod"
import dayjs from "dayjs"
import relativeTime from "dayjs/plugin/relativeTime"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Image from "next/image"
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
      </div>
    </div>
  )
}
