import { FastifyReply, FastifyRequest } from "fastify";
import { makeGetLikesByCommentUseCase } from "@/use-cases/factory/likes/make-get-likes-by-comment-use-case";
import { z } from "zod";

export async function getLikesByCommentController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const paramsSchema = z.object({
    publicId: z.string(),
  });

  const { publicId } = paramsSchema.parse(request.params);

  const getLikesByCommentUseCase = makeGetLikesByCommentUseCase();
  const { likes } = await getLikesByCommentUseCase.execute({
    commentPublicId: publicId,
  });

  return reply.status(200).send(likes);
}
