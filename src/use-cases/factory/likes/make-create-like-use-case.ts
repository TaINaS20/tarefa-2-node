import { PrismaLikesRepository } from "@/repositories/prisma/likes-prisma-repository";
import { CreateLikeUseCase } from "../../likes/create-like";

export function makeCreateLikeUseCase() {
  const likesRepository = new PrismaLikesRepository();
  const useCase = new CreateLikeUseCase(likesRepository);
  return useCase;
}
