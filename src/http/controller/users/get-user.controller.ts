import { FastifyRequest, FastifyReply } from "fastify";
import { makeGetUserUseCase } from "@/use-cases/factory/users/make-get-user-use-case";

export async function getUser(request: FastifyRequest, reply: FastifyReply) {
  const { publicId } = request.params as { publicId: string };

  const getUserUseCase = makeGetUserUseCase();
  const { user } = await getUserUseCase.execute(publicId);

  if (!user) {
    return reply.status(404).send({ message: "Usuário não encontrado" });
  }

  return reply.send(user);
}
