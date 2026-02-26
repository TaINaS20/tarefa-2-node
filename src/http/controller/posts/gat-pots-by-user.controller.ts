import { FastifyRequest, FastifyReply } from "fastify";
import { makeGetPostsByUserUseCase } from "@/use-cases/factory/posts/make-get-posts-by-user-use-case";

export async function getPostsByUser(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const { userPublicId } = request.params as { userPublicId: string };

  const getPostsByUserUseCase = makeGetPostsByUserUseCase();
  const { posts } = await getPostsByUserUseCase.execute(userPublicId);

  return reply.send(posts);
}
