import { PostsRepository } from "@/repositories/posts-repository";

export class GetPostUseCase {
  constructor(private postsRepository: PostsRepository) {}

  async execute(publicId: string) {
    const post = await this.postsRepository.findById(publicId);
    return { post };
  }
}
