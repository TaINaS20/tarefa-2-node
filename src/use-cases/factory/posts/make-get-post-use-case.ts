import { PrismaPostsRepository } from "@/repositories/prisma/posts-prisma-repository";
import { GetPostUseCase } from "../../posts/get-posts";

export function makeGetPostUseCase() {
  const postsRepository = new PrismaPostsRepository();
  const useCase = new GetPostUseCase(postsRepository);

  return useCase;
}
