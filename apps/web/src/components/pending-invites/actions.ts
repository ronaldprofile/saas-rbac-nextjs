"use server"

import { acceptInvite, rejectInvite } from "@/http"
import { revalidateTag } from "next/cache"

export async function acceptInviteAction(inviteId: string) {
  await acceptInvite(inviteId)
  revalidateTag("organizations")
}

export async function rejectInviteAction(inviteId: string) {
  await rejectInvite({ inviteId })
  revalidateTag("organizations")
}
