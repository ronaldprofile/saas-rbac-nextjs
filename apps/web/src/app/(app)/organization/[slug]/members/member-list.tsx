import { getCurrentOrganization } from "@/auth/get-current-organization"
import { ability } from "@/auth/get-permissions"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { getMembers, getMembership, getOrganization } from "@/http"
import { organizationSchema } from "@saas/auth"
import { ArrowLeftRight, UserMinus } from "lucide-react"
import Image from "next/image"
import { removeMemberAction } from "./actions"
import { UpdateMemberRole } from "./update-member-role"

export async function MemberList() {
  const currentOrg = await getCurrentOrganization()

  const [{ members }, { membership }, { organization }] = await Promise.all([
    await getMembers(currentOrg!),
    await getMembership(currentOrg!),
    await getOrganization(currentOrg!),
  ])

  const permissions = await ability()

  const authOrganization = organizationSchema.parse(organization)
  const canTransferOwnership = permissions?.can(
    "transfer_ownership",
    authOrganization
  )

  const canRemoveUser = permissions?.can("delete", "User")
  const canUpdateUser = permissions?.cannot("update", "User")

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Members</h2>

      <div className="rounded border">
        <Table>
          <TableBody>
            {members.map((member) => {
              const isMembership = member.userId === membership.userId
              const isOwnership = member.userId === organization.ownerId

              return (
                <TableRow key={member.id}>
                  <TableCell className="w-12 p-2.5">
                    <Avatar>
                      <AvatarFallback />
                      {member.avatarUrl && (
                        <Image
                          src={member.avatarUrl}
                          alt={member.name ?? ""}
                          width={32}
                          height={32}
                          className="aspect-square size-full"
                        />
                      )}
                    </Avatar>
                  </TableCell>

                  <TableCell className="py-2.5">
                    <div className="flex flex-col">
                      <span className="inline-flex items-center gap-2 font-medium">
                        {member.name}
                        {member.userId === membership.userId && (
                          <div className="bg-muted rounded px-1 py-0.5 text-xs">
                            Me
                          </div>
                        )}
                        {member.userId === organization.ownerId && (
                          <div className="bg-muted rounded px-1 py-0.5 text-xs">
                            Owner
                          </div>
                        )}
                      </span>
                      <span className="text-muted-foreground text-xs">
                        {member.email}
                      </span>
                    </div>
                  </TableCell>

                  <TableCell className="p-2.5">
                    <div className="flex items-center justify-end gap-2">
                      {canTransferOwnership && (
                        <Button
                          size={"sm"}
                          variant={"ghost"}
                          className="cursor-pointer"
                          disabled={isOwnership || isMembership}
                        >
                          <ArrowLeftRight className="mr-2 size-4" />
                          Transfer ownership
                        </Button>
                      )}

                      <UpdateMemberRole
                        memberId={member.id}
                        value={member.role}
                        disabled={isOwnership || isMembership || canUpdateUser}
                      />

                      {canRemoveUser && (
                        <form action={removeMemberAction.bind(null, member.id)}>
                          <Button
                            size={"sm"}
                            variant={"destructive"}
                            disabled={isOwnership || isMembership}
                          >
                            <UserMinus className="mr-2 size-4" />
                            Remove
                          </Button>
                        </form>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
