import fastify from "fastify"
import fastifyCors from "@fastify/cors"
import fastifyJWT from "@fastify/jwt"
import fastifySwagger from "@fastify/swagger"
import fastifySwaggerUI from "@fastify/swagger-ui"
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  ZodTypeProvider,
} from "fastify-type-provider-zod"

import {
  createAccount,
  authenticateWithPassword,
  getProfile,
  requestPasswordRecover,
  resetPassword,
  authenticateWithGithub,
} from "./routes"
import { errorHandler } from "./routes/error-handler"

const app = fastify().withTypeProvider<ZodTypeProvider>()

app.setSerializerCompiler(serializerCompiler)
app.setValidatorCompiler(validatorCompiler)

app.setErrorHandler(errorHandler)

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: "Next.js SaaS",
      description: "Full-stack SaaS app with multi tenant & RBAC",
      version: "1.0.0",
    },
    servers: [],
  },
  transform: jsonSchemaTransform,
})

app.register(fastifySwaggerUI, {
  routePrefix: "/docs",
})

app.register(fastifyJWT, {
  secret: "my-jwt-secret",
})

app.register(fastifyCors)

// routes
app.register(createAccount)
app.register(authenticateWithPassword)
app.register(authenticateWithGithub)
app.register(getProfile)
app.register(requestPasswordRecover)
app.register(resetPassword)

app
  .listen({ port: 3333 })
  .then(() => console.log("Server is running on port 3333"))
