import { Button } from "@/components/ui/button"
import { XCircle } from "lucide-react"
import { getCurrentOrganization } from "@/auth/get-current-organization"
import { shutdownOrganization } from "@/http"
import { redirect } from "next/navigation"

export async function ShutdownOrganization() {
  async function action() {
    "use server"
    const currentOrg = await getCurrentOrganization()

    await shutdownOrganization(currentOrg!)

    redirect("/")
  }

  return (
    <form action={action}>
      <Button type="submit" variant={"destructive"} className="cursor-pointer">
        <XCircle className="mr-2 size-4" />
        Shutdown organization
      </Button>
    </form>
  )
}
