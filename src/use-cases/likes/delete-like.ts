import { LikesRepository } from "@/repositories/likes-repository";

interface DeleteLikeRequest {
  publicId: string;
}

export class DeleteLikeUseCase {
  constructor(private likesRepository: LikesRepository) {}

  async execute({ publicId }: DeleteLikeRequest) {
    const like = await this.likesRepository.delete(publicId);

    return { like };
  }
}
