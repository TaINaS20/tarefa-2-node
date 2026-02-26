import { PrismaCommentsRepository } from "@/repositories/prisma/comments-prisma-repository";
import { GetCommentsByPostUseCase } from "@/use-cases/comments/get-comments-by-post";

export function makeGetCommentsByPostUseCase() {
  const commentsRepository = new PrismaCommentsRepository();
  const useCase = new GetCommentsByPostUseCase(commentsRepository);

  return useCase;
}
