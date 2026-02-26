import { FastifyRequest, FastifyReply } from "fastify";
import { makeDeleteCommentUseCase } from "@/use-cases/factory/comments/make-delete-comment-use-case";

export async function deleteComment(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const { publicId } = request.params as { publicId: string };

  const deleteCommentUseCase = makeDeleteCommentUseCase();
  await deleteCommentUseCase.execute({ publicId });

  return reply.status(204).send();
}
