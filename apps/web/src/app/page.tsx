import { auth } from "@/auth/get-user"

export default async function Home() {
  const { user } = await auth()

  return (
    <div>
      <h1>Hello, {user.name}</h1>
    </div>
  )
}
