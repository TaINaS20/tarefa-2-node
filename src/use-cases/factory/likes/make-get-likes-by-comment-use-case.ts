import { PrismaLikesRepository } from "@/repositories/prisma/likes-prisma-repository";
import { GetLikesByCommentUseCase } from "../../likes/get-likes-by-comment";

export function makeGetLikesByCommentUseCase() {
  const likesRepository = new PrismaLikesRepository();
  const useCase = new GetLikesByCommentUseCase(likesRepository);
  return useCase;
}
