import { getCurrentOrganization } from "@/auth/get-current-organization"
import { ability } from "@/auth/get-permissions"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { getInvites } from "@/http"
import { RevokeInviteButton } from "./revoke-invite-button"
import { CreateInviteForm } from "./create-invite-form"

export async function Invites() {
  const currentOrg = await getCurrentOrganization()
  const { invites } = await getInvites(currentOrg!)

  const permissions = await ability()

  const canCreateInvite = permissions?.can("create", "Invite")

  return (
    <div className="space-y-4">
      {canCreateInvite && (
        <Card>
          <CardHeader>
            <CardTitle>Create invite</CardTitle>
            <CardDescription></CardDescription>
          </CardHeader>

          <CardContent>
            <CreateInviteForm />
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Invites</h2>

        <div className="rounded border">
          <Table>
            <TableBody>
              {invites.map((invite) => {
                return (
                  <TableRow key={invite.id}>
                    <TableCell className="w-12 p-2.5">
                      <span className="text-muted-foreground">
                        {invite.email}
                      </span>
                    </TableCell>

                    <TableCell className="py-2.5">{invite.role}</TableCell>

                    <TableCell className="p-2.5">
                      <div className="flex justify-end">
                        <RevokeInviteButton inviteId={invite.id} />
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}

              {invites.length === 0 && (
                <TableRow>
                  <TableCell className="text-muted-foreground text-center">
                    No invites found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
