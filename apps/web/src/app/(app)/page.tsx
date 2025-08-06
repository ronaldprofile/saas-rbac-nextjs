import { Header } from "@/components/header"

export default async function Home() {
  return (
    <div className="space-y-4 p-4">
      <Header />

      <main className="mx-auto w-full max-w-[1200px]">
        <h1 className="text-muted-foreground text-sm">
          Select an organization
        </h1>
      </main>
    </div>
  )
}
