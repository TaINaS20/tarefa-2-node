import { FastifyRequest, FastifyReply } from "fastify";
import { makeCreatePostUseCase } from "@/use-cases/factory/make-create-post-use-case";
import { z } from "zod";

export async function createPost(request: FastifyRequest, reply: FastifyReply) {
  const bodySchema = z.object({
    titulo: z.string(),
    conteudo: z.string(),
    userPublicId: z.string(),
  });

  const { titulo, conteudo, userPublicId } = bodySchema.parse(request.body);

  const createPostUseCase = makeCreatePostUseCase();
  const { post } = await createPostUseCase.execute({
    titulo,
    conteudo,
    userPublicId,
  });

  return reply.status(201).send(post);
}
