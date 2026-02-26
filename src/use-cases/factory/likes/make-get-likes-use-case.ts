import { PrismaLikesRepository } from "@/repositories/prisma/likes-prisma-repository";
import { GetLikesUseCase } from "../../likes/get-likes";

export function makeGetLikesUseCase() {
  const likesRepository = new PrismaLikesRepository();
  const useCase = new GetLikesUseCase(likesRepository);
  return useCase;
}
