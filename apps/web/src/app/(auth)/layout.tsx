import { isAuthenticated } from "@/auth/is-authenticated"
import { redirect } from "next/navigation"

export default async function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const isLogged = await isAuthenticated()

  if (isLogged) {
    redirect("/")
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm">{children}</div>
    </div>
  )
}
