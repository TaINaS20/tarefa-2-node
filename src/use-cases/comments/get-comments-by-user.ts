import { CommentsRepository } from "@/repositories/comments-repository";

interface GetCommentsByUserRequest {
  publicId: string;
}

export class GetCommentsByUserUseCase {
  constructor(private commentsRepository: CommentsRepository) {}

  async execute({ publicId }: GetCommentsByUserRequest) {
    const comments = await this.commentsRepository.findByUserPublicId(publicId);

    return { comments };
  }
}
