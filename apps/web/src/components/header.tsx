import { Slash } from "lucide-react"
import { Logo } from "./Logo"
import { ProfileButton } from "./profile-button"
import { OrganizationSwitcher } from "./organization-switcher"
import { ability } from "@/auth/get-permissions"
import { Separator } from "./ui/separator"
import { ThemeSwitcher } from "./theme/theme-switcher"
import Link from "next/link"
import { ProjectSwitcher } from "./project-switcher"
import { PendingInvites } from "./pending-invites/pending-invites"

export async function Header() {
  const permissions = await ability()

  return (
    <header className="mx-auto flex max-w-[1200px] items-center justify-between">
      <div className="flex items-center gap-3">
        <Link href={"/"}>
          <Logo />
        </Link>

        <Slash className="text-border size-4 -rotate-[24deg]" />

        <OrganizationSwitcher />

        {permissions?.can("get", "Project") && (
          <>
            <Slash className="text-border size-4 -rotate-[24deg]" />
            <ProjectSwitcher />
          </>
        )}
      </div>

      <div className="flex items-center gap-4">
        <PendingInvites />
        <ThemeSwitcher />

        <div className="h-5">
          <Separator orientation="vertical" />
        </div>

        <ProfileButton />
      </div>
    </header>
  )
}
