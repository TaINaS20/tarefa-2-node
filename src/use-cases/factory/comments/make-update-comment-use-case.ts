import { PrismaCommentsRepository } from "@/repositories/prisma/comments-prisma-repository";
import { UpdateCommentUseCase } from "../../comments/update-comments";

export function makeUpdateCommentUseCase() {
  const commentsRepository = new PrismaCommentsRepository();
  const useCase = new UpdateCommentUseCase(commentsRepository);
  return useCase;
}
