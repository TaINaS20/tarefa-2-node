import { PrismaCommentsRepository } from "@/repositories/prisma/comments-prisma-repository";
import { GetCommentUseCase } from "../../comments/get-comment";

export function makeGetCommentUseCase() {
  const commentsRepository = new PrismaCommentsRepository();
  const useCase = new GetCommentUseCase(commentsRepository);
  return useCase;
}
