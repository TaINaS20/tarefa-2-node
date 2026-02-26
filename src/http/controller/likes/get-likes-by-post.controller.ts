import { FastifyReply, FastifyRequest } from "fastify";
import { makeGetLikesByPostUseCase } from "@/use-cases/factory/likes/make-get-likes-by-post-use-case";
import { z } from "zod";

export async function getLikesByPostController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const paramsSchema = z.object({
    publicId: z.string(),
  });

  const { publicId } = paramsSchema.parse(request.params);

  const getLikesByPostUseCase = makeGetLikesByPostUseCase();
  const { likes } = await getLikesByPostUseCase.execute({
    postPublicId: publicId,
  });

  return reply.status(200).send(likes);
}
