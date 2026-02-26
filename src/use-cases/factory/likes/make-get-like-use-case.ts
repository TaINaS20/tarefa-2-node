import { PrismaLikesRepository } from "@/repositories/prisma/likes-prisma-repository";
import { GetLikeUseCase } from "../../likes/get-like";

export function makeGetLikeUseCase() {
  const likesRepository = new PrismaLikesRepository();
  const useCase = new GetLikeUseCase(likesRepository);

  return useCase;
}
