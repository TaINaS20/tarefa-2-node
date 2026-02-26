import { FastifyRequest, FastifyReply } from "fastify";
import { z } from "zod";
import { makeAuthenticateUseCase } from "@/use-cases/factory/users/make-authenticate-use-case";
import { InvalidCredentialsError } from "@/use-cases/errors/invalid-credentials-error";

export async function authenticate(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const bodySchema = z.object({
    email: z.string().email(),
    senha: z.string(),
  });

  const { email, senha } = bodySchema.parse(request.body);

  try {
    const authenticateUseCase = makeAuthenticateUseCase();
    const { user } = await authenticateUseCase.execute({ email, senha });

    const token = await reply.jwtSign(
      {},
      {
        sign: {
          sub: user.publicId,
        },
      },
    );

    return reply.send({
      token,
      user: {
        publicId: user.publicId,
        nome: user.nome,
        email: user.email,
      },
    });
  } catch (error) {
    if (error instanceof InvalidCredentialsError) {
      return reply.status(401).send({ message: "Credenciais inválidas" });
    }
    throw error;
  }
}
