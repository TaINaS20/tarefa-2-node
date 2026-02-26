import { PrismaLikesRepository } from "@/repositories/prisma/likes-prisma-repository";
import { GetLikesByPostUseCase } from "../../likes/get-likes-by-post";

export function makeGetLikesByPostUseCase() {
  const likesRepository = new PrismaLikesRepository();
  const useCase = new GetLikesByPostUseCase(likesRepository);

  return useCase;
}
