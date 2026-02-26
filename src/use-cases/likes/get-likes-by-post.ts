import { LikesRepository } from "@/repositories/likes-repository";

interface GetLikesByPostRequest {
  postPublicId: string;
}

export class GetLikesByPostUseCase {
  constructor(private likesRepository: LikesRepository) {}

  async execute({ postPublicId }: GetLikesByPostRequest) {
    const likes = await this.likesRepository.findByPostPublicId(postPublicId);

    return { likes };
  }
}
