import { getCurrentOrganization } from "@/auth/get-current-organization"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { getProjects } from "@/http"
import { ArrowRight } from "lucide-react"

import dayjs from "dayjs"
import relativeTime from "dayjs/plugin/relativeTime"
import Link from "next/link"

dayjs.extend(relativeTime)

export async function ProjectList() {
  const currentOrg = await getCurrentOrganization()

  const { projects } = await getProjects(currentOrg!)

  return (
    <div className="grid grid-cols-3 gap-4">
      {projects.map((project) => (
        <Card key={project.id} className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle>{project.name}</CardTitle>
            <CardDescription className="line-clamp-3 leading-relaxed">
              {project.description}
            </CardDescription>
          </CardHeader>

          <CardFooter className="flex items-center gap-2">
            <Avatar className="size-6">
              {project.owner.avatarUrl && (
                <AvatarImage src={project.owner.avatarUrl} />
              )}
              <AvatarFallback />
            </Avatar>

            <span className="text-muted-foreground text-xs">
              <span className="text-foreground font-medium">
                {project.owner.name}{" "}
              </span>
              {dayjs(project.createdAt).fromNow()}
            </span>

            <Button className="ml-auto" variant={"outline"} size={"sm"} asChild>
              <Link
                href={`/organization/${currentOrg}/project/${project.slug}`}
              >
                View
                <ArrowRight className="ml-2 size-3" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
