import { LikesRepository } from "@/repositories/likes-repository";
interface GetLikesByUserRequest {
  userId: string;
}

export class GetLikesByUserUseCase {
  constructor(private likesRepository: LikesRepository) {}

  async execute({ userId }: GetLikesByUserRequest) {
    const likes = await this.likesRepository.findByUserPublicId(userId);
    return { likes };
  }
}
