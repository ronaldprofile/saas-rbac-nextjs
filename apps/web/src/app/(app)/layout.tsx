import { isAuthenticated } from "@/auth/is-authenticated"
import { Header } from "@/components/header"
import { redirect } from "next/navigation"

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const isLogged = await isAuthenticated()

  if (!isLogged) {
    redirect("/sign-in")
  }

  return <>{children}</>
}
