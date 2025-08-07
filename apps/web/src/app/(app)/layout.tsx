import { isAuthenticated } from "@/auth/is-authenticated"
import { redirect } from "next/navigation"

export default async function AppLayout({
  children,
  sheet,
}: Readonly<{
  children: React.ReactNode
  sheet: React.ReactNode
}>) {
  const isLogged = await isAuthenticated()

  if (!isLogged) {
    redirect("/sign-in")
  }

  return (
    <>
      {children} {sheet}
    </>
  )
}
