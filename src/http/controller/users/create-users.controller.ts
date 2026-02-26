import { FastifyRequest, FastifyReply } from "fastify";
import { z } from "zod";
import { makeRegisterUseCase } from "@/use-cases/factory/users/make-register-use-case";

export async function createUser(request: FastifyRequest, reply: FastifyReply) {
  const bodySchema = z.object({
    nome: z.string(),
    email: z.string().email(),
    senha: z.string(),
    foto: z.string().optional(),
  });

  const { nome, email, senha, foto } = bodySchema.parse(request.body);

  const registerUseCase = makeRegisterUseCase();

  const { user } = await registerUseCase.execute({
    nome,
    email,
    senha,
    foto,
  });

  return reply.status(201).send(user);
}
