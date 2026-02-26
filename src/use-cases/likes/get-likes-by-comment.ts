import { LikesRepository } from "@/repositories/likes-repository";

interface GetLikesByCommentRequest {
  commentPublicId: string;
}

export class GetLikesByCommentUseCase {
  constructor(private likesRepository: LikesRepository) {}

  async execute({ commentPublicId }: GetLikesByCommentRequest) {
    const likes =
      await this.likesRepository.findByCommentPublicId(commentPublicId);

    return { likes };
  }
}
