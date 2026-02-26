import { FastifyReply, FastifyRequest } from "fastify";
import { makeGetCommentsUseCase } from "@/use-cases/factory/comments/make-get-comments-use-case";

export async function getCommentsController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const getCommentsUseCase = makeGetCommentsUseCase();
  const { comments } = await getCommentsUseCase.execute();

  return reply.status(200).send(comments);
}
