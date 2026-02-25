import { PostsRepository } from "@/repositories/posts-repository";

export class ListPostsUseCase {
  constructor(private postsRepository: PostsRepository) {}

  async execute() {
    const posts = await this.postsRepository.findAll();
    return { posts };
  }
}
