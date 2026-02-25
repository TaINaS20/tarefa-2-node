import { Post, Prisma } from "@prisma/client";

export interface PostsRepository {
  create(data: Prisma.PostCreateInput): Promise<Post>;
  findAll(): Promise<Post[]>;
  findById(id: string): Promise<Post | null>;
  findByUserId(userId: string): Promise<Post[]>;
  update(id: string, data: Prisma.PostUpdateInput): Promise<Post>;
  delete(id: string): Promise<Post>;
}
