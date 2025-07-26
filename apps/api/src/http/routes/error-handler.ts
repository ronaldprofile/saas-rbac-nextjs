import type { FastifyInstance } from "fastify"
import { BadRequestError, UnauthorizedError } from "./_errors"

type FastifyErrorHandler = FastifyInstance["errorHandler"]

export const errorHandler: FastifyErrorHandler = (error, request, reply) => {
  if (error.code === "FST_ERR_VALIDATION") {
    return reply.status(400).send({
      message: "Validation Error",
      errors: error?.validation?.map((err) => ({
        field: err.instancePath.replace(/^\//, ""),
        message: err.message,
      })),
    })
  }

  if (error instanceof BadRequestError) {
    return reply.status(400).send({
      message: error.message,
    })
  }

  if (error instanceof UnauthorizedError) {
    return reply.status(401).send({
      message: error.message,
    })
  }

  return reply.status(500).send({ message: "Internal server error" })
}
