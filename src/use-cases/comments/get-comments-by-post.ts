import { CommentsRepository } from "@/repositories/comments-repository";

interface GetCommentsByPostRequest {
  publicId: string;
}

export class GetCommentsByPostUseCase {
  constructor(private commentsRepository: CommentsRepository) {}

  async execute({ publicId }: GetCommentsByPostRequest) {
    const comments = await this.commentsRepository.findByPostPublicId(publicId);

    return { comments };
  }
}
