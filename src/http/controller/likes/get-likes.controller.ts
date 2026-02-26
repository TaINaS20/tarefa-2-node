import { FastifyReply, FastifyRequest } from "fastify";
import { makeGetLikesUseCase } from "@/use-cases/factory/likes/make-get-likes-use-case";

export async function getLikesController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const getLikesUseCase = makeGetLikesUseCase();
  const { likes } = await getLikesUseCase.execute();

  return reply.status(200).send(likes);
}
