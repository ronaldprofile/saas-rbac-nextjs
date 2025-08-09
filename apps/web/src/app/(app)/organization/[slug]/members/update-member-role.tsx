"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Role } from "@saas/auth"
import type { ComponentProps } from "react"
import { updateMemberAction } from "./actions"

interface UpdateMemberRoleProps extends ComponentProps<typeof Select> {
  memberId: string
}

export function UpdateMemberRole({
  memberId,
  ...props
}: UpdateMemberRoleProps) {
  async function updateRole(role: Role) {
    await updateMemberAction(memberId, role)
  }

  return (
    <Select onValueChange={updateRole} {...props}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Update role" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="ADMIN">Admin</SelectItem>
        <SelectItem value="MEMBER">Member</SelectItem>
        <SelectItem value="BILLING">Billing</SelectItem>
      </SelectContent>
    </Select>
  )
}
