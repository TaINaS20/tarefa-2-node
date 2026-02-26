import { PrismaLikesRepository } from "@/repositories/prisma/likes-prisma-repository";
import { DeleteLikeUseCase } from "../../likes/delete-like";

export function makeDeleteLikeUseCase() {
  const likesRepository = new PrismaLikesRepository();
  const useCase = new DeleteLikeUseCase(likesRepository);

  return useCase;
}
