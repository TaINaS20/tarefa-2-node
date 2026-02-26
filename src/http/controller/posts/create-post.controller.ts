import { FastifyRequest, FastifyReply } from "fastify";
import { makeCreatePostUseCase } from "@/use-cases/factory/posts/make-create-post-use-case";
import { z } from "zod";

export async function createPost(request: FastifyRequest, reply: FastifyReply) {
  const bodySchema = z.object({
    titulo: z.string(),
    conteudo: z.string(),
  });

  const { titulo, conteudo } = bodySchema.parse(request.body);

  const userId = request.user.sub;

  const createPostUseCase = makeCreatePostUseCase();
  const { post } = await createPostUseCase.execute({
    titulo,
    conteudo,
    userId,
  });

  return reply.status(201).send(post);
}
