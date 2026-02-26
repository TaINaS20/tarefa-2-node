import { FastifyRequest, FastifyReply } from "fastify";
import { z } from "zod";
import { makeUpdateCommentUseCase } from "@/use-cases/factory/comments/make-update-comment-use-case";

export async function updateComment(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const paramsSchema = z.object({
    publicId: z.string(),
  });

  const bodySchema = z.object({
    conteudo: z.string(),
  });

  const { publicId } = paramsSchema.parse(request.params);
  const { conteudo } = bodySchema.parse(request.body);

  const updateCommentUseCase = makeUpdateCommentUseCase();
  const { comment } = await updateCommentUseCase.execute({
    publicId,
    conteudo,
  });

  return reply.status(200).send(comment);
}
