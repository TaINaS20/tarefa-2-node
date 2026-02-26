import { FastifyRequest, FastifyReply } from "fastify";
import { makeListPostsUseCase } from "@/use-cases/factory/posts/make-list-posts-use-case";

export async function getPosts(request: FastifyRequest, reply: FastifyReply) {
  const listPostsUseCase = makeListPostsUseCase();
  const { posts } = await listPostsUseCase.execute();

  return reply.send(posts);
}
