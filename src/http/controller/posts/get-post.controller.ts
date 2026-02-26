import { FastifyRequest, FastifyReply } from "fastify";
import { makeGetPostUseCase } from "@/use-cases/factory/posts/make-get-post-use-case";

export async function getPost(request: FastifyRequest, reply: FastifyReply) {
  const { publicId } = request.params as { publicId: string };

  const getPostUseCase = makeGetPostUseCase();
  const { post } = await getPostUseCase.execute(publicId);

  if (!post) {
    return reply.status(404).send({ error: "Post not found" });
  }

  return reply.send(post);
}
