import { FastifyReply, FastifyRequest } from "fastify";
import { makeGetCommentUseCase } from "@/use-cases/factory/comments/make-get-comment-use-case";
import { z } from "zod";

export async function getCommentController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const paramsSchema = z.object({
    publicId: z.string(),
  });

  const { publicId } = paramsSchema.parse(request.params);

  const getCommentUseCase = makeGetCommentUseCase();
  const { comment } = await getCommentUseCase.execute({ publicId });

  return reply.status(200).send(comment);
}
