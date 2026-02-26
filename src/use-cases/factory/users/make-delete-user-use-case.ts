import { PrismaUsersRepository } from "@/repositories/prisma/users-prisma-repository";
import { DeleteUserUseCase } from "../../users/delete-user";

export function makeDeleteUserUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const useCase = new DeleteUserUseCase(usersRepository);

  return useCase;
}
