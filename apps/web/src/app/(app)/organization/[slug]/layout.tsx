import { Header } from "@/components/header"
import { OrganizationTabs } from "./components/Tabs"

export default function OrgLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div>
      <div className="pt-6">
        <Header />
      </div>

      <OrganizationTabs />

      <main className="mx-auto w-full max-w-[1200px] py-4">{children}</main>
    </div>
  )
}
