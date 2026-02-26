import { LikesRepository } from "@/repositories/likes-repository";
import { prisma } from "@/libs/prisma";
import { ResourceNotFoundError } from "../errors/resource-not-found-error";

interface CreateLikeRequest {
  postPublicId?: string;
  commentPublicId?: string;
  userId: string;
}

export class CreateLikeUseCase {
  constructor(private likesRepository: LikesRepository) {}

  async execute({ postPublicId, commentPublicId, userId }: CreateLikeRequest) {
    if (!postPublicId && !commentPublicId) {
      throw new Error("Like deve estar associado a um Post ou Comentário");
    }

    if (postPublicId && commentPublicId) {
      throw new Error(
        "Like não pode estar associado a Post e Comentário ao mesmo tempo",
      );
    }

    // userId vem do token JWT como publicId
    const user = await prisma.user.findUnique({
      where: { publicId: userId },
    });

    if (!user) {
      throw new ResourceNotFoundError();
    }

    if (postPublicId) {
      const post = await prisma.post.findUnique({
        where: { publicId: postPublicId },
      });

      if (!post) {
        throw new ResourceNotFoundError();
      }

      const like = await this.likesRepository.create({
        user: {
          connect: { id: user.id },
        },
        post: {
          connect: { id: post.id },
        },
      });

      return { like };
    }

    const comment = await prisma.comment.findUnique({
      where: { publicId: commentPublicId },
    });

    if (!comment) {
      throw new ResourceNotFoundError();
    }

    const like = await this.likesRepository.create({
      user: {
        connect: { id: user.id },
      },
      comment: {
        connect: { id: comment.id },
      },
    });

    return { like };
  }
}
