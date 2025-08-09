import { ability } from "@/auth/get-permissions"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ShutdownOrganization } from "./shutdown-organization-button"
import { OrganizationForm } from "../organization-form"
import { getCurrentOrganization } from "@/auth/get-current-organization"
import { getOrganization } from "@/http"
import { Billing } from "./billing"

export default async function SettingsPage() {
  const permission = await ability()

  const canGetBilling = permission?.can("get", "Billing")
  const canUpdateOrganization = permission?.can("update", "Organization")
  const canShutdownOrganization = permission?.can("delete", "Organization")

  const currentOrg = await getCurrentOrganization()
  const { organization } = await getOrganization(currentOrg!)

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Settings</h1>

      <div className="space-y-4">
        {canUpdateOrganization && (
          <Card>
            <CardHeader>
              <CardTitle>Organization settings</CardTitle>
              <CardDescription>
                Update your organization details
              </CardDescription>
            </CardHeader>

            <CardContent>
              <OrganizationForm
                isUpdating
                initialData={{
                  name: organization.name,
                  domain: organization.domain,
                  shouldAttachUsersByDomain:
                    organization.shouldAttachUsersByDomain,
                }}
              />
            </CardContent>
          </Card>
        )}

        {canGetBilling && <Billing />}

        {canShutdownOrganization && (
          <Card>
            <CardHeader>
              <CardTitle>Shutdown organization</CardTitle>
              <CardDescription>
                This will delete all organization data including all projects.
                You cannot undo this action
              </CardDescription>
            </CardHeader>

            <CardContent>
              <ShutdownOrganization />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
