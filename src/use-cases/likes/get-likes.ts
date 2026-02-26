import { LikesRepository } from "@/repositories/likes-repository";

interface GetLikesRequest {
  publicId: string;
}

export class GetLikesUseCase {
  constructor(private likesRepository: LikesRepository) {}

  async execute() {
    const likes = await this.likesRepository.findAll();
    return { likes };
  }
}
