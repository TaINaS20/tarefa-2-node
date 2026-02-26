import { CommentsRepository } from "@/repositories/comments-repository";

export class GetCommentsUseCase {
  constructor(private commentsRepository: CommentsRepository) {}

  async execute() {
    const comments = await this.commentsRepository.findAll();
    return { comments };
  }
}
