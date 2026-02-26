import { PrismaUsersRepository } from "@/repositories/prisma/users-prisma-repository";
import { GetUserUseCase } from "../../users/get-users";

export function makeGetUserUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const useCase = new GetUserUseCase(usersRepository);

  return useCase;
}
