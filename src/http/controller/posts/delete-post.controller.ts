import { FastifyRequest, FastifyReply } from "fastify";
import { makeDeletePostUseCase } from "@/use-cases/factory/posts/make-delete-post-use-case";
import { ResourceNotFoundError } from "@/use-cases/errors/resource-not-found-error";

export async function deletePost(request: FastifyRequest, reply: FastifyReply) {
  const { publicId } = request.params as { publicId: string };

  try {
    const deletePostUseCase = makeDeletePostUseCase();
    await deletePostUseCase.execute(publicId);

    return reply.status(204).send();
  } catch (error) {
    if (error instanceof ResourceNotFoundError) {
      return reply.status(404).send({ message: error.message });
    }
    throw error;
  }
}
