import { PrismaPostsRepository } from "@/repositories/prisma/posts-prisma-repository";
import { DeletePostUseCase } from "../../posts/delete-post";

export function makeDeletePostUseCase() {
  const postsRepository = new PrismaPostsRepository();
  const useCase = new DeletePostUseCase(postsRepository);

  return useCase;
}
