import { PostsRepository } from "@/repositories/posts-repository";
import { ResourceNotFoundError } from "../errors/resource-not-found-error";

export class DeletePostUseCase {
  constructor(private postsRepository: PostsRepository) {}

  async execute(publicId: string) {
    const post = await this.postsRepository.findById(publicId);

    if (!post) {
      throw new ResourceNotFoundError();
    }

    await this.postsRepository.delete(publicId);
  }
}
