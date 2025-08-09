import { auth } from "@/http/middleware"
import { prisma } from "@/lib"
import type { FastifyInstance } from "fastify"
import type { ZodTypeProvider } from "fastify-type-provider-zod"
import { z } from "zod"
import { BadRequestError, UnauthorizedError } from "../_errors"
import { getUserPermissions } from "@/utils/get-user-permissions"
import { roleSchema } from "@saas/auth"

export async function getMembers(app: FastifyInstance) {
  app
    .withTypeProvider<ZodTypeProvider>()
    .register(auth)
    .get(
      "/organizations/:slug/members",
      {
        schema: {
          tags: ["members"],
          summary: "Get organization members",
          security: [{ bearerAuth: [] }],
          params: z.object({
            slug: z.string(),
          }),
          response: {
            201: z.object({
              members: z.array(
                z.object({
                  id: z.uuid(),
                  role: roleSchema,
                  name: z.string().nullable(),
                  avatarUrl: z.url().nullable(),
                  userId: z.uuid(),
                  email: z.email(),
                })
              ),
            }),
          },
        },
      },
      async (request, reply) => {
        const userId = await request.getCurrentUserId()

        const { slug } = request.params

        const { organization, membership } =
          await request.getUserMembership(slug)

        const { cannot } = getUserPermissions(userId, membership.role)

        if (cannot("get", "User"))
          throw new UnauthorizedError(
            "You're not allowed to see organization member"
          )

        const members = await prisma.member.findMany({
          select: {
            id: true,
            role: true,
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                avatarUrl: true,
              },
            },
          },
          where: {
            organizationId: organization.id,
          },
          orderBy: {
            role: "asc",
          },
        })

        if (!members)
          throw new BadRequestError("Organization members not found")

        const membersWithRoles = members.map(
          ({ user: { id: userId, ...user }, ...member }) => {
            return {
              ...user,
              ...member,
              userId,
            }
          }
        )

        return reply.status(201).send({ members: membersWithRoles })
      }
    )
}
