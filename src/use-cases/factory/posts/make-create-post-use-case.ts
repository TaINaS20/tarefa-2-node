import { PrismaPostsRepository } from "@/repositories/prisma/posts-prisma-repository";
import { PrismaUsersRepository } from "@/repositories/prisma/users-prisma-repository";
import { CreatePostUseCase } from "../../posts/create-post";

export function makeCreatePostUseCase() {
  const postsRepository = new PrismaPostsRepository();
  const usersRepository = new PrismaUsersRepository();
  const useCase = new CreatePostUseCase(postsRepository, usersRepository);

  return useCase;
}
