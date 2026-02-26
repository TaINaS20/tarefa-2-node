import { FastifyRequest, FastifyReply } from "fastify";
import { makeUpdatePostUseCase } from "@/use-cases/factory/posts/make-update-post-use-case";
import { ResourceNotFoundError } from "@/use-cases/errors/resource-not-found-error";
import { z } from "zod";

export async function updatePost(request: FastifyRequest, reply: FastifyReply) {
  const { publicId } = request.params as { publicId: string };

  const bodySchema = z.object({
    titulo: z.string().optional(),
    conteudo: z.string().optional(),
  });

  const data = bodySchema.parse(request.body);

  try {
    const updatePostUseCase = makeUpdatePostUseCase();
    const { post } = await updatePostUseCase.execute({ publicId, ...data });

    return reply.send(post);
  } catch (error) {
    if (error instanceof ResourceNotFoundError) {
      return reply.status(404).send({ message: error.message });
    }
    throw error;
  }
}
