import { PrismaCommentsRepository } from "@/repositories/prisma/comments-prisma-repository";
import { DeleteCommentUseCase } from "../../comments/delete-comments";

export function makeDeleteCommentUseCase() {
  const commentsRepository = new PrismaCommentsRepository();
  const useCase = new DeleteCommentUseCase(commentsRepository);

  return useCase;
}
