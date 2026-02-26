import { FastifyRequest, FastifyReply } from "fastify";
import { makeUpdateUserUseCase } from "@/use-cases/factory/users/make-update-user-use-case";
import { ResourceNotFoundError } from "@/use-cases/errors/resource-not-found-error";
import { z } from "zod";

export async function updateUser(request: FastifyRequest, reply: FastifyReply) {
  const { publicId } = request.params as { publicId: string };

  const bodySchema = z.object({
    nome: z.string().optional(),
    email: z.string().email().optional(),
    senha: z.string().optional(),
    foto: z.string().optional(),
  });

  const data = bodySchema.parse(request.body);

  try {
    const updateUserUseCase = makeUpdateUserUseCase();
    const { user } = await updateUserUseCase.execute({ publicId, ...data });

    return reply.send(user);
  } catch (error) {
    if (error instanceof ResourceNotFoundError) {
      return reply.status(404).send({ message: error.message });
    }
    throw error;
  }
}
