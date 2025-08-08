"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"

export function NavLink(props: React.ComponentProps<typeof Link>) {
  const pathname = usePathname()

  const isActive = pathname.toString() === props.href

  return <Link {...props} data-current={isActive} />
}
