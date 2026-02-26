import { PrismaPostsRepository } from "@/repositories/prisma/posts-prisma-repository";
import { ListPostsUseCase } from "../../posts/list-posts";

export function makeListPostsUseCase() {
  const postsRepository = new PrismaPostsRepository();
  const useCase = new ListPostsUseCase(postsRepository);

  return useCase;
}
