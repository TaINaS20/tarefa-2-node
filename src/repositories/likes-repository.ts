import { Like, Prisma } from "@prisma/client";

export interface LikesRepository {
  create(data: Prisma.LikeCreateInput): Promise<Like>;
  findAll(): Promise<Like[]>;
  findById(publicId: string): Promise<Like | null>;
  findByPostPublicId(postPublicId: string): Promise<Like[]>;
  findByCommentPublicId(commentPublicId: string): Promise<Like[]>;
  findByUserPublicId(userPublicId: string): Promise<Like[]>;
  delete(publicId: string): Promise<Like>;
}
