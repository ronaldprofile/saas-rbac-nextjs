import { auth } from "@/http/middleware"
import { prisma } from "@/lib"
import type { FastifyInstance } from "fastify"
import type { ZodTypeProvider } from "fastify-type-provider-zod"
import { z } from "zod"
import { BadRequestError, UnauthorizedError } from "../_errors"
import { getUserPermissions } from "@/utils/get-user-permissions"

export async function getProject(app: FastifyInstance) {
  app
    .withTypeProvider<ZodTypeProvider>()
    .register(auth)
    .get(
      "/organizations/:orgSlug/projects/:projectSlug",
      {
        schema: {
          tags: ["projects"],
          summary: "Get project details",
          security: [{ bearerAuth: [] }],
          params: z.object({
            orgSlug: z.string(),
            projectSlug: z.string(),
          }),
          response: {
            201: z.object({
              project: z.object({
                id: z.uuid(),
                description: z.string(),
                name: z.string(),
                slug: z.string(),
                avatarUrl: z.url().nullable(),
                organizationId: z.uuid(),
                ownerId: z.uuid(),
                owner: z.object({
                  id: z.uuid(),
                  name: z.string().nullable(),
                  avatarUrl: z.url().nullable(),
                }),
              }),
            }),
          },
        },
      },
      async (request, reply) => {
        const userId = await request.getCurrentUserId()

        const { orgSlug, projectSlug } = request.params

        const { organization, membership } =
          await request.getUserMembership(orgSlug)

        const { cannot } = getUserPermissions(userId, membership.role)

        if (cannot("get", "Project"))
          throw new UnauthorizedError("You're not allowed to see new projects")

        const project = await prisma.project.findUnique({
          select: {
            id: true,
            name: true,
            description: true,
            avatarUrl: true,
            slug: true,
            ownerId: true,
            organizationId: true,
            owner: {
              select: {
                id: true,
                name: true,
                avatarUrl: true,
              },
            },
          },
          where: {
            slug: projectSlug,
            organizationId: organization.id,
          },
        })

        if (!project) throw new BadRequestError("Project not found")

        return reply.status(201).send({ project })
      }
    )
}
