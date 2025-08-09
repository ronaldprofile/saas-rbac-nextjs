"use client"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useFormState } from "@/hooks"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertTriangle, CheckCircle, Loader2 } from "lucide-react"
import {
  createOrganizationAction,
  updateOrganizationAction,
  type OrganizationSchema,
} from "./actions"

type OrganizationProps = {
  isUpdating?: boolean
  initialData?: OrganizationSchema
}

export function OrganizationForm({
  isUpdating,
  initialData,
}: OrganizationProps) {
  const formAction = isUpdating
    ? updateOrganizationAction
    : createOrganizationAction

  const [formState, handleSubmit, isPending] = useFormState(formAction)

  const { errors, message, success } = formState
  const showAlert = success === false && message

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {showAlert && (
        <Alert variant={"destructive"}>
          <AlertTriangle className="size-4" />
          <AlertTitle>Save organization failed!</AlertTitle>
          <AlertDescription>{message}</AlertDescription>
        </Alert>
      )}

      {success === true && message && (
        <Alert variant={"success"}>
          <CheckCircle className="size-4" />
          <AlertTitle>Success!</AlertTitle>
          <AlertDescription>{message}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          name="name"
          type="name"
          id="name"
          defaultValue={initialData?.name}
        />

        {errors?.name && (
          <p className="text-sm text-red-500 dark:text-red-400">
            {errors?.name.errors[0]}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="domain">Email domain</Label>
        <Input
          name="domain"
          type="text"
          id="domain"
          inputMode="url"
          placeholder="example.com"
          defaultValue={initialData?.domain ?? undefined}
        />

        {errors?.domain && (
          <p className="text-sm text-red-500 dark:text-red-400">
            {errors?.domain.errors[0]}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-start gap-3">
          <Checkbox
            id="shouldAttachUsersByDomain"
            name="shouldAttachUsersByDomain"
            defaultChecked={initialData?.shouldAttachUsersByDomain}
          />
          <div className="space-y-2">
            <Label htmlFor="shouldAttachUsersByDomain">
              Auto-join new members
            </Label>
            <p className="text-muted-foreground text-sm">
              This will automatically invite all members with same e-mail domain
              to this organization.
            </p>
          </div>
        </div>

        {errors?.shouldAttachUsersByDomain && (
          <p className="text-sm text-red-500 dark:text-red-400">
            {errors?.shouldAttachUsersByDomain.errors[0]}
          </p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full cursor-pointer"
        disabled={isPending}
      >
        {isPending ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          "Save organization"
        )}
      </Button>
    </form>
  )
}
