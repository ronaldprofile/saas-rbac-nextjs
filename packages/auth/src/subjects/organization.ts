import z from "zod"
import { organizationSchema } from "../models/organization"

export const organizationSubject = z.tuple([
  z.union([
    z.literal("manage"),
    z.literal("delete"),
    z.literal("update"),
    z.literal("transfer_ownership"),
  ]),
  z.union([organizationSchema, z.literal("Organization")]),
])

export type OrganizationSubject = z.infer<typeof organizationSubject>
