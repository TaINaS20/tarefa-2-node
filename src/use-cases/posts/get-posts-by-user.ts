import { PostsRepository } from "@/repositories/posts-repository";

export class GetPostsByUserUseCase {
  constructor(private postsRepository: PostsRepository) {}

  async execute(userPublicId: string) {
    const posts = await this.postsRepository.findByUserId(userPublicId);
    return { posts };
  }
}
