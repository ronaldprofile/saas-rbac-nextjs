"use client"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useFormState } from "@/hooks"
import { AlertTriangle, CheckCircle, Loader2 } from "lucide-react"
import { projectAction } from "./actions"
import { Textarea } from "@/components/ui/textarea"
import { queryClient } from "@/lib/tanstack-query"
import { useParams } from "next/navigation"

export function ProjectForm() {
  const { slug: orgSlug } = useParams<{
    slug: string
  }>()

  async function onCreateProject() {
    queryClient.invalidateQueries({
      queryKey: ["projects", orgSlug],
    })
  }

  const [formState, handleSubmit, isPending] = useFormState(
    projectAction,
    onCreateProject
  )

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
        <Input name="name" type="name" id="name" />

        {errors?.name && (
          <p className="text-sm text-red-500 dark:text-red-400">
            {errors?.name.errors[0]}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          name="description"
          id="description"
          className="h-14 resize-none"
        />

        {errors?.description && (
          <p className="text-sm text-red-500 dark:text-red-400">
            {errors?.description.errors[0]}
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
          "Save project"
        )}
      </Button>
    </form>
  )
}
