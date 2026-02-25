import { prisma } from "@/libs/prisma";
import { PostsRepository } from "../posts-repository";
import { Prisma, Post } from "@prisma/client";

export class PrismaPostsRepository implements PostsRepository {
  async create(data: Prisma.PostCreateInput): Promise<Post> {
    return prisma.post.create({ data });
  }

  async findAll(): Promise<Post[]> {
    return prisma.post.findMany({
      include: { user: true },
    });
  }

  async findById(publicId: string): Promise<Post | null> {
    return prisma.post.findUnique({
      where: { publicId },
      include: { user: true },
    });
  }

  async findByUserId(userPublicId: string): Promise<Post[]> {
    const user = await prisma.user.findUnique({
      where: { publicId: userPublicId },
    });
    if (!user) return [];
    return prisma.post.findMany({
      where: { userId: user.id },
    });
  }

  async update(publicId: string, data: Prisma.PostUpdateInput): Promise<Post> {
    return prisma.post.update({
      where: { publicId },
      data,
    });
  }

  async delete(publicId: string): Promise<Post> {
    return prisma.post.delete({
      where: { publicId },
    });
  }
}
