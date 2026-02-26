import { PrismaUsersRepository } from "@/repositories/prisma/users-prisma-repository";
import { ListUsersUseCase } from "../../users/list-users";

export function makeListUsersUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const useCase = new ListUsersUseCase(usersRepository);

  return useCase;
}
