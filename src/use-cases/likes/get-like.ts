import { LikesRepository } from "@/repositories/likes-repository";
import { ResourceNotFoundError } from "../errors/resource-not-found-error";

interface GetLikeRequest {
  publicId: string;
}

export class GetLikeUseCase {
  constructor(private likesRepository: LikesRepository) {}

  async execute({ publicId }: GetLikeRequest) {
    const like = await this.likesRepository.findById(publicId);

    if (!like) {
      throw new ResourceNotFoundError();
    }

    return { like };
  }
}
