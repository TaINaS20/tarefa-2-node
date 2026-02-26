import { PrismaCommentsRepository } from "@/repositories/prisma/comments-prisma-repository";
import { GetCommentsByUserUseCase } from "../../comments/get-comments-by-user";

export function makeGetCommentsByUserUseCase() {
  const commentsRepository = new PrismaCommentsRepository();
  const useCase = new GetCommentsByUserUseCase(commentsRepository);

  return useCase;
}
