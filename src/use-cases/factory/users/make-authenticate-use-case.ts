import { PrismaUsersRepository } from "@/repositories/prisma/users-prisma-repository";
import { AuthenticateUseCase } from "../../users/authenticate";

export function makeAuthenticateUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const useCase = new AuthenticateUseCase(usersRepository);

  return useCase;
}
