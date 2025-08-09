import { ability } from "@/auth/get-permissions"
import { Invites } from "./invites"
import { MemberList } from "./member-list"

export default async function MembersPage() {
  const permissions = await ability()

  const canGetUsers = permissions?.can("get", "User")
  const canGetInvites = permissions?.can("get", "Invite")

  return (
    <div className="space-y-4">
      <div className="space-y-4">
        {canGetInvites && <Invites />}
        {canGetUsers && <MemberList />}
      </div>
    </div>
  )
}
