import { auth } from "@/http/middleware"
import { prisma } from "@/lib"
import type { FastifyInstance } from "fastify"
import type { ZodTypeProvider } from "fastify-type-provider-zod"
import { z } from "zod"
import { BadRequestError } from "../_errors"
import { createSlug } from "@/utils/create-slug"

export async function createOrganization(app: FastifyInstance) {
  app
    .withTypeProvider<ZodTypeProvider>()
    .register(auth)
    .post(
      "/organizations",
      {
        schema: {
          tags: ["organizations"],
          summary: "Create a new organization",
          security: [{ bearerAuth: [] }],
          body: z.object({
            name: z.string(),
            domain: z.string().nullish(),
            shouldAttachUsersByDomain: z.boolean().optional(),
          }),
          response: {
            201: z.object({
              organizationId: z.uuid(),
            }),
          },
        },
      },
      async (request, reply) => {
        const userId = await request.getCurrentUserId()
        const { name, domain, shouldAttachUsersByDomain } = request.body

        if (domain) {
          const orgByDomain = await prisma.organization.findUnique({
            where: { domain },
          })

          if (orgByDomain)
            throw new BadRequestError(
              "Another org with same domain already exists"
            )
        }

        const org = await prisma.organization.create({
          data: {
            name,
            shouldAttachUsersByDomain,
            slug: createSlug(name),
            domain,
            ownerId: userId,
            members: {
              create: {
                role: "ADMIN",
                userId,
              },
            },
          },
        })

        return reply.status(201).send({
          organizationId: org.id,
        })
      }
    )
}
