import { defineAbilityFor, projectSchema } from "@saas/auth"

const project = projectSchema.parse({
  id: "project-id",
  ownerId: "user-id",
})

const ability = defineAbilityFor({ role: "MEMBER", id: "user-id" })

console.log(ability.can("update", project))
