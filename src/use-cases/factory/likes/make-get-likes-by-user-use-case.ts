import { PrismaLikesRepository } from "@/repositories/prisma/likes-prisma-repository";
import { GetLikesByUserUseCase } from "../../likes/get-likes-by-user";

export function makeGetLikesByUserUseCase() {
  const likesRepository = new PrismaLikesRepository();
  const useCase = new GetLikesByUserUseCase(likesRepository);
  return useCase;
}
