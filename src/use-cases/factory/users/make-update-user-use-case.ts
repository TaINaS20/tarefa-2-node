import { PrismaUsersRepository } from "@/repositories/prisma/users-prisma-repository";
import { UpdateUserUseCase } from "../../users/update-user";

export function makeUpdateUserUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const useCase = new UpdateUserUseCase(usersRepository);

  return useCase;
}
