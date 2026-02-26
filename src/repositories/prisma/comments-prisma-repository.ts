import { prisma } from "@/libs/prisma";
import { CommentsRepository } from "../comments-repository";
import { Prisma, Comment } from "@prisma/client";

export class PrismaCommentsRepository implements CommentsRepository {
  async create(data: Prisma.CommentCreateInput): Promise<Comment> {
    return prisma.comment.create({ data });
  }

  async findAll(): Promise<Comment[]> {
    return prisma.comment.findMany({
      include: {
        user: true,
        post: true,
        likes: true,
      },
    });
  }

  async findById(publicId: string): Promise<Comment | null> {
    return prisma.comment.findUnique({
      where: { publicId },
      include: {
        user: true,
        post: true,
        likes: true,
      },
    });
  }

  async findByPostPublicId(postPublicId: string): Promise<Comment[]> {
    const post = await prisma.post.findUnique({
      where: { publicId: postPublicId },
    });

    if (!post) {
      return [];
    }

    return prisma.comment.findMany({
      where: { postId: post.id },
      include: {
        user: true,
        post: true,
        likes: true,
      },
    });
  }

  async findByUserPublicId(userPublicId: string): Promise<Comment[]> {
    const user = await prisma.user.findUnique({
      where: { publicId: userPublicId },
    });

    if (!user) {
      return [];
    }

    return prisma.comment.findMany({
      where: { userId: user.id },
      include: {
        user: true,
        post: true,
        likes: true,
      },
    });
  }

  async update(
    publicId: string,
    data: Prisma.CommentUpdateInput,
  ): Promise<Comment> {
    return prisma.comment.update({
      where: { publicId },
      data,
      include: {
        user: true,
        post: true,
        likes: true,
      },
    });
  }

  async delete(publicId: string): Promise<Comment> {
    return prisma.comment.delete({
      where: { publicId },
    });
  }
}

export const commentsRepository = new PrismaCommentsRepository();
