import { OrganizationForm } from "./organization-form"
import { Header } from "@/components/header"

export default async function createOrganizationPage() {
  return (
    <div className="space-y-4 p-4">
      <Header />

      <main className="mx-auto w-full max-w-[1200px] space-y-4">
        <h1 className="text-2xl font-bold">Create organization</h1>

        <OrganizationForm />
      </main>
    </div>
  )
}
