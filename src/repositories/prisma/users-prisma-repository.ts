import { prisma } from "@/libs/prisma";
import { UsersRepository } from "../users-repository";
import { Prisma, User } from "@prisma/client";

export class PrismaUsersRepository implements UsersRepository {
  async create(data: Prisma.UserCreateInput): Promise<User> {
    return prisma.user.create({ data });
  }

  async findAll(): Promise<User[]> {
    return prisma.user.findMany({
      include: { posts: true },
    });
  }

  async findById(publicId: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { publicId },
      include: { posts: true },
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  async findByPublicId(publicId: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { publicId },
      include: { posts: true },
    });
  }

  async update(publicId: string, data: Prisma.UserUpdateInput): Promise<User> {
    return prisma.user.update({
      where: { publicId },
      data,
    });
  }

  async delete(publicId: string): Promise<User> {
    return prisma.user.delete({
      where: { publicId },
    });
  }
}

export const usersRepository = new PrismaUsersRepository();
