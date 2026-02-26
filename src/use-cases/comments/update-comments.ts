import { CommentsRepository } from "@/repositories/comments-repository";

interface UpdateCommentRequest {
  publicId: string;
  conteudo: string;
}

export class UpdateCommentUseCase {
  constructor(private commentsRepository: CommentsRepository) {}

  async execute({ publicId, conteudo }: UpdateCommentRequest) {
    const comment = await this.commentsRepository.update(publicId, {
      conteudo,
    });

    return { comment };
  }
}
