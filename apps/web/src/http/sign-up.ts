import { api } from "./http-client"

interface SignUpRequest {
  name: string
  email: string
  password: string
}

type SignUpResponse = void

export async function signUp({
  email,
  password,
  name,
}: SignUpRequest): Promise<SignUpResponse> {
  await api.post("users", {
    json: { name, email, password },
  })
}
