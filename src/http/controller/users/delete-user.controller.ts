import { FastifyRequest, FastifyReply } from "fastify";
import { makeDeleteUserUseCase } from "@/use-cases/factory/users/make-delete-user-use-case";
import { ResourceNotFoundError } from "@/use-cases/errors/resource-not-found-error";

export async function deleteUser(request: FastifyRequest, reply: FastifyReply) {
  const { publicId } = request.params as { publicId: string };

  try {
    const deleteUserUseCase = makeDeleteUserUseCase();
    await deleteUserUseCase.execute(publicId);

    return reply.status(204).send();
  } catch (error) {
    if (error instanceof ResourceNotFoundError) {
      return reply.status(404).send({ message: error.message });
    }
    throw error;
  }
}
