import { FastifyReply, FastifyRequest } from "fastify";
import { makeGetCommentsByPostUseCase } from "@/use-cases/factory/comments/make-get-comments-by-post-use-case";
import { z } from "zod";

export async function getCommentByPostController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const paramsSchema = z.object({
    publicId: z.string(),
  });

  const { publicId } = paramsSchema.parse(request.params);

  const getCommentsByPostUseCase = makeGetCommentsByPostUseCase();
  const { comments } = await getCommentsByPostUseCase.execute({ publicId });

  return reply.status(200).send(comments);
}
