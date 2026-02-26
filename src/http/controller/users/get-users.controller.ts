import { FastifyRequest, FastifyReply } from "fastify";
import { makeListUsersUseCase } from "@/use-cases/factory/users/make-list-users-use-case";

export async function getUsers(request: FastifyRequest, reply: FastifyReply) {
  const listUsersUseCase = makeListUsersUseCase();
  const { users } = await listUsersUseCase.execute();
  return reply.send(users);
}
