import { FastifyReply, FastifyRequest } from "fastify";
import { makeGetCommentsByUserUseCase } from "@/use-cases/factory/comments/make-get-comments-by-user-use-case";
import { z } from "zod";

export async function getCommentByUserController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const paramsSchema = z.object({
    publicId: z.string(),
  });

  const { publicId } = paramsSchema.parse(request.params);

  const getCommentsByUserUseCase = makeGetCommentsByUserUseCase();
  const { comments } = await getCommentsByUserUseCase.execute({ publicId });

  return reply.status(200).send(comments);
}
