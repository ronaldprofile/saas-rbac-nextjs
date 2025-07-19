import z from "zod"
import { projectSchema } from "../models/project"

export const projectSubject = z.tuple([
  z.union([
    z.literal("manage"),
    z.literal("create"),
    z.literal("update"),
    z.literal("delete"),
    z.literal("get"),
  ]),
  z.union([projectSchema, z.literal("Project")]),
])

export type ProjectSubject = z.infer<typeof projectSubject>
