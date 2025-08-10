import { auth } from "@/http/middleware"
import { prisma } from "@/lib"
import type { FastifyInstance } from "fastify"
import type { ZodTypeProvider } from "fastify-type-provider-zod"
import { z } from "zod"
import { UnauthorizedError } from "../_errors"
import { getUserPermissions } from "@/utils/get-user-permissions"
import { roleSchema } from "@saas/auth"

export async function getInvites(app: FastifyInstance) {
  app
    .withTypeProvider<ZodTypeProvider>()
    .register(auth)
    .get(
      "/organizations/:slug/invites",
      {
        schema: {
          tags: ["invites"],
          summary: "Get all organization invites",
          security: [{ bearerAuth: [] }],
          params: z.object({
            slug: z.string(),
          }),
          response: {
            200: z.object({
              invites: z.array(
                z.object({
                  id: z.uuid(),
                  email: z.email(),
                  createdAt: z.date(),
                  role: roleSchema,
                  author: z
                    .object({
                      id: z.uuid(),
                      name: z.string().nullable(),
                    })
                    .nullable(),
                })
              ),
            }),
          },
        },
      },
      async (request) => {
        const userId = await request.getCurrentUserId()

        const { slug } = request.params

        const { organization, membership } =
          await request.getUserMembership(slug)

        const { cannot } = getUserPermissions(userId, membership.role)

        if (cannot("get", "Invite"))
          throw new UnauthorizedError(
            "You're not allowed to get organization invites"
          )

        const invites = await prisma.invite.findMany({
          select: {
            id: true,
            email: true,
            createdAt: true,
            role: true,
            author: {
              select: {
                id: true,
                name: true,
                avatarUrl: true,
              },
            },
          },
          where: {
            organizationId: organization.id,
          },
          orderBy: {
            createdAt: "desc",
          },
        })

        return { invites }
      }
    )
}
