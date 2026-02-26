import { FastifyReply, FastifyRequest } from "fastify";
import { makeGetLikeUseCase } from "@/use-cases/factory/likes/make-get-like-use-case";
import { z } from "zod";

export async function getLikeController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const paramsSchema = z.object({
    publicId: z.string(),
  });

  const { publicId } = paramsSchema.parse(request.params);

  const getLikeUseCase = makeGetLikeUseCase();
  const { like } = await getLikeUseCase.execute({ publicId });

  return reply.status(200).send(like);
}
