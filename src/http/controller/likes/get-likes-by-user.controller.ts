import { FastifyReply, FastifyRequest } from "fastify";
import { makeGetLikesByUserUseCase } from "@/use-cases/factory/likes/make-get-likes-by-user-use-case";
import { z } from "zod";

export async function getLikesByUserController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const paramsSchema = z.object({
    publicId: z.string(),
  });

  const { publicId } = paramsSchema.parse(request.params);

  const getLikesByUserUseCase = makeGetLikesByUserUseCase();
  const { likes } = await getLikesByUserUseCase.execute({ userId: publicId });

  return reply.status(200).send(likes);
}
