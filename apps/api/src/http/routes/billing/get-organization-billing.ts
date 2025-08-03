import { auth } from "@/http/middleware"
import { getUserPermissions } from "@/utils/get-user-permissions"
import type { FastifyInstance } from "fastify"
import type { ZodTypeProvider } from "fastify-type-provider-zod"
import { z } from "zod"
import { UnauthorizedError } from "../_errors"
import { prisma } from "@/lib"

const UNIT_PER_MEMBER = 10 // dollar
const UNIT_PER_PROJECT = 20 // dollar

export async function getOrganizationBilling(app: FastifyInstance) {
  app
    .withTypeProvider<ZodTypeProvider>()
    .register(auth)
    .get(
      "/organizations/:slug/billing",
      {
        schema: {
          tags: ["billing"],
          summary: "Get billing from organization",
          security: [{ bearerAuth: [] }],
          params: z.object({
            slug: z.string(),
          }),
          response: {
            200: z.object({
              billing: z.object({
                seats: z.object({
                  amount: z.number(),
                  unit: z.number(),
                  price: z.number(),
                }),
                projects: z.object({
                  amount: z.number(),
                  unit: z.number(),
                  price: z.number(),
                }),
                total: z.number(),
              }),
            }),
          },
        },
      },
      async (request) => {
        const { slug } = request.params

        const userId = await request.getCurrentUserId()
        const { organization, membership } =
          await request.getUserMembership(slug)

        const { cannot } = getUserPermissions(userId, membership.role)

        if (cannot("get", "Billing"))
          throw new UnauthorizedError(
            "You're not allowed to get billing details from this organization"
          )

        const [amountOfMembers, amountOfProjects] = await Promise.all([
          prisma.member.count({
            where: {
              organizationId: organization.id,
              role: {
                not: "BILLING",
              },
            },
          }),
          prisma.project.count({
            where: {
              organizationId: organization.id,
            },
          }),
        ])

        return {
          billing: {
            seats: {
              amount: amountOfMembers,
              unit: UNIT_PER_MEMBER,
              price: amountOfMembers * UNIT_PER_MEMBER,
            },
            projects: {
              amount: amountOfProjects,
              unit: UNIT_PER_PROJECT,
              price: amountOfProjects * UNIT_PER_PROJECT,
            },

            total:
              amountOfMembers * UNIT_PER_MEMBER +
              amountOfProjects * UNIT_PER_PROJECT,
          },
        }
      }
    )
}
