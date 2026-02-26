import { CommentsRepository } from "@/repositories/comments-repository";
import { prisma } from "@/libs/prisma";
import { ResourceNotFoundError } from "../errors/resource-not-found-error";

interface CreateCommentRequest {
  conteudo: string;
  postPublicId: string;
  userId: string;
}

export class CreateCommentUseCase {
  constructor(private commentsRepository: CommentsRepository) {}

  async execute({ conteudo, postPublicId, userId }: CreateCommentRequest) {
    // userId vem do token JWT como publicId
    const user = await prisma.user.findUnique({
      where: { publicId: userId },
    });

    if (!user) {
      throw new ResourceNotFoundError();
    }

    const post = await prisma.post.findUnique({
      where: { publicId: postPublicId },
    });

    if (!post) {
      throw new ResourceNotFoundError();
    }

    const comment = await this.commentsRepository.create({
      conteudo,
      user: {
        connect: { id: user.id },
      },
      post: {
        connect: { id: post.id },
      },
    });

    return { comment };
  }
}
