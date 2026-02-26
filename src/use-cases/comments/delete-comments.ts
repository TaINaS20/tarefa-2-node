import { CommentsRepository } from "@/repositories/comments-repository";

interface DeleteCommentRequest {
  publicId: string;
}

export class DeleteCommentUseCase {
  constructor(private commentsRepository: CommentsRepository) {}

  async execute({ publicId }: DeleteCommentRequest) {
    const comment = await this.commentsRepository.delete(publicId);

    return { comment };
  }
}
