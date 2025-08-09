import { getCurrentOrganization } from "@/auth/get-current-organization"
import { ability } from "@/auth/get-permissions"
import { NavLink } from "@/components/nav-link"
import { Button } from "@/components/ui/button"

export async function OrganizationTabs() {
  const currentOrg = await getCurrentOrganization()

  const permission = await ability()

  const canGetProjects = permission?.can("get", "Project")
  const canGetMembers = permission?.can("get", "User")

  const canGetBilling = permission?.can("get", "Billing")
  const canUpdateOrganization = permission?.can("update", "Organization")

  return (
    <div className="border-b py-4">
      <nav className="mx-auto flex w-full max-w-[1200px] items-center gap-2">
        {canGetProjects && (
          <Button
            asChild
            className="text-muted-foreground data-[current=true]:text-foreground data-[current=true]:border-input border border-transparent"
            variant={"ghost"}
            size={"sm"}
          >
            <NavLink href={`/organization/${currentOrg}`}>Projects</NavLink>
          </Button>
        )}

        {canGetMembers && (
          <Button
            asChild
            className="text-muted-foreground data-[current=true]:text-foreground data-[current=true]:border-input border border-transparent"
            variant={"ghost"}
            size={"sm"}
          >
            <NavLink href={`/organization/${currentOrg}/members`}>
              Members
            </NavLink>
          </Button>
        )}

        {(canUpdateOrganization || canGetBilling) && (
          <Button
            asChild
            className="text-muted-foreground data-[current=true]:text-foreground data-[current=true]:border-input border border-transparent"
            variant={"ghost"}
            size={"sm"}
          >
            <NavLink href={`/organization/${currentOrg}/settings`}>
              Settings & Billing
            </NavLink>
          </Button>
        )}
      </nav>
    </div>
  )
}
