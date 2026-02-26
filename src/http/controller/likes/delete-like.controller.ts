import { FastifyRequest, FastifyReply } from "fastify";
import { makeDeleteLikeUseCase } from "@/use-cases/factory/likes/make-delete-like-use-case";

export async function deleteLike(request: FastifyRequest, reply: FastifyReply) {
  const { publicId } = request.params as { publicId: string };

  const deleteLikeUseCase = makeDeleteLikeUseCase();
  await deleteLikeUseCase.execute({ publicId });

  return reply.status(204).send();
}
