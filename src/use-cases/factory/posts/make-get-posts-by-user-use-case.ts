import { PrismaPostsRepository } from "@/repositories/prisma/posts-prisma-repository";
import { GetPostsByUserUseCase } from "../../posts/get-posts-by-user";

export function makeGetPostsByUserUseCase() {
  const postsRepository = new PrismaPostsRepository();
  const useCase = new GetPostsByUserUseCase(postsRepository);

  return useCase;
}
