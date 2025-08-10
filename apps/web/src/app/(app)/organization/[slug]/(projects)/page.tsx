import { getCurrentOrganization } from "@/auth/get-current-organization"
import { ability } from "@/auth/get-permissions"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Link from "next/link"
import { ProjectList } from "./project-list"

export default async function ProjectsPage() {
  const currentOrg = await getCurrentOrganization()
  const permissions = await ability()

  const canCreateProject = permissions?.can("create", "Project")
  const canGetProjects = permissions?.can("get", "Project")

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Projects</h1>

        {canCreateProject && (
          <Button asChild size={"sm"}>
            <Link href={`/organization/${currentOrg}/create-project`}>
              <Plus className="mr-2 size-4" />
              Create project
            </Link>
          </Button>
        )}
      </div>

      {canGetProjects ? (
        <ProjectList />
      ) : (
        <p className="text-muted-foreground text-sm">
          You're not allowed to see organization projects
        </p>
      )}
    </div>
  )
}
