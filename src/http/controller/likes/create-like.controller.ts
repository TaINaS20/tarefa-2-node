import { FastifyRequest, FastifyReply } from "fastify";
import { z } from "zod";
import { makeCreateLikeUseCase } from "@/use-cases/factory/likes/make-create-like-use-case";

export async function createLike(request: FastifyRequest, reply: FastifyReply) {
  const bodySchema = z.object({
    postPublicId: z.string().optional(),
    commentPublicId: z.string().optional(),
  });

  const { postPublicId, commentPublicId } = bodySchema.parse(request.body);

  const userId = request.user.sub;

  const createLikeUseCase = makeCreateLikeUseCase();
  const { like } = await createLikeUseCase.execute({
    postPublicId,
    commentPublicId,
    userId,
  });

  return reply.status(201).send(like);
}
