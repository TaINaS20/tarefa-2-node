import { PrismaCommentsRepository } from "@/repositories/prisma/comments-prisma-repository";
import { CreateCommentUseCase } from "../../comments/create-comments";

export function makeCreateCommentUseCase() {
  const commentsRepository = new PrismaCommentsRepository();
  const useCase = new CreateCommentUseCase(commentsRepository);

  return useCase;
}
