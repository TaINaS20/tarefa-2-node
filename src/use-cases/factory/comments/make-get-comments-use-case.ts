import { PrismaCommentsRepository } from "@/repositories/prisma/comments-prisma-repository";
import { GetCommentsUseCase } from "../../comments/get-comments";

export function makeGetCommentsUseCase() {
  const commentsRepository = new PrismaCommentsRepository();
  const useCase = new GetCommentsUseCase(commentsRepository);

  return useCase;
}
