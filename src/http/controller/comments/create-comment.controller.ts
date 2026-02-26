import { FastifyRequest, FastifyReply } from "fastify";
import { z } from "zod";
import { makeCreateCommentUseCase } from "@/use-cases/factory/comments/make-create-comment-use-case";

export async function createComment(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const bodySchema = z.object({
    conteudo: z.string(),
    postPublicId: z.string(),
  });

  const { conteudo, postPublicId } = bodySchema.parse(request.body);

  const userId = request.user.sub;

  const createCommentUseCase = makeCreateCommentUseCase();
  const { comment } = await createCommentUseCase.execute({
    conteudo,
    postPublicId,
    userId,
  });

  return reply.status(201).send(comment);
}
