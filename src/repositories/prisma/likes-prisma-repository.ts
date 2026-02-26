import { prisma } from "@/libs/prisma";
import { LikesRepository } from "../likes-repository";
import { Prisma, Like } from "@prisma/client";

export class PrismaLikesRepository implements LikesRepository {
  async create(data: Prisma.LikeCreateInput): Promise<Like> {
    return prisma.like.create({ data });
  }

  async findAll(): Promise<Like[]> {
    return prisma.like.findMany({
      include: {
        user: true,
        post: true,
        comment: true,
      },
    });
  }

  async findById(publicId: string): Promise<Like | null> {
    return prisma.like.findUnique({
      where: { publicId },
      include: {
        user: true,
        post: true,
        comment: true,
      },
    });
  }

  async findByPostPublicId(postPublicId: string): Promise<Like[]> {
    const post = await prisma.post.findUnique({
      where: { publicId: postPublicId },
    });

    if (!post) {
      return [];
    }

    return prisma.like.findMany({
      where: {
        postId: post.id,
      },
      include: {
        user: true,
        post: true,
        comment: true,
      },
    });
  }

  async findByCommentPublicId(commentPublicId: string): Promise<Like[]> {
    const comment = await prisma.comment.findUnique({
      where: { publicId: commentPublicId },
    });

    if (!comment) {
      return [];
    }

    return prisma.like.findMany({
      where: {
        commentId: comment.id,
      },
      include: {
        user: true,
        post: true,
        comment: true,
      },
    });
  }

  async findByUserPublicId(userPublicId: string): Promise<Like[]> {
    const user = await prisma.user.findUnique({
      where: { publicId: userPublicId },
    });

    if (!user) {
      return [];
    }

    return prisma.like.findMany({
      where: {
        userId: user.id,
      },
      include: {
        user: true,
        post: true,
        comment: true,
      },
    });
  }

  async delete(publicId: string): Promise<Like> {
    return prisma.like.delete({
      where: { publicId },
    });
  }
}

export const likesRepository = new PrismaLikesRepository();
