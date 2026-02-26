import { CommentsRepository } from "@/repositories/comments-repository";
import { ResourceNotFoundError } from "../errors/resource-not-found-error";

interface GetCommentRequest {
  publicId: string;
}

export class GetCommentUseCase {
  constructor(private commentsRepository: CommentsRepository) {}

  async execute({ publicId }: GetCommentRequest) {
    const comment = await this.commentsRepository.findById(publicId);

    if (!comment) {
      throw new ResourceNotFoundError();
    }

    return { comment };
  }
}
