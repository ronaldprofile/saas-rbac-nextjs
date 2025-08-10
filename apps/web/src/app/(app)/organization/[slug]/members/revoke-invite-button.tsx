import { Button } from "@/components/ui/button"
import { revokeInviteAction } from "./actions"
import { XOctagon } from "lucide-react"

interface RemoveInviteButtonProps {
  inviteId: string
}

export function RevokeInviteButton({ inviteId }: RemoveInviteButtonProps) {
  return (
    <form action={revokeInviteAction.bind(null, inviteId)}>
      <Button
        type="submit"
        variant={"destructive"}
        size={"sm"}
        className="cursor-pointer"
      >
        <XOctagon className="mr-2 size-4" />
        Remove invite
      </Button>
    </form>
  )
}
