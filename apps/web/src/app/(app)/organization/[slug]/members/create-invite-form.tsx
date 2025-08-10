"use client"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useFormState } from "@/hooks"
import { AlertTriangle, CheckCircle, Loader2, UserPlus } from "lucide-react"
import { createInviteAction } from "./actions"

export function CreateInviteForm() {
  const [formState, handleSubmit, isPending] = useFormState(createInviteAction)

  const { errors, message, success } = formState
  const showAlert = success === false && message

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {showAlert && (
        <Alert variant={"destructive"}>
          <AlertTriangle className="size-4" />
          <AlertTitle>Invite failed!</AlertTitle>
          <AlertDescription>{message}</AlertDescription>
        </Alert>
      )}

      <div className="flex items-center gap-2">
        <div className="flex-1 space-y-2">
          <Input
            name="email"
            type="email"
            id="email"
            placeholder="example@gmail.com"
          />

          {errors?.email && (
            <p className="text-sm text-red-500 dark:text-red-400">
              {errors?.email.errors[0]}
            </p>
          )}
        </div>

        <Select defaultValue="MEMBER" name="role">
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Update role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ADMIN">Admin</SelectItem>
            <SelectItem value="MEMBER">Member</SelectItem>
            <SelectItem value="BILLING">Billing</SelectItem>
          </SelectContent>
        </Select>

        <Button type="submit" className="cursor-pointer" disabled={isPending}>
          {isPending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <>
              <UserPlus className="size-4" />
              Invite user
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
