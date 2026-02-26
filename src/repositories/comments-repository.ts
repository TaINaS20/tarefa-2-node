import { Comment, Prisma } from "@prisma/client";

export interface CommentsRepository {
  create(data: Prisma.CommentCreateInput): Promise<Comment>;
  findAll(): Promise<Comment[]>;
  findById(publicId: string): Promise<Comment | null>;
  findByPostPublicId(postPublicId: string): Promise<Comment[]>;
  findByUserPublicId(userPublicId: string): Promise<Comment[]>;
  update(publicId: string, data: Prisma.CommentUpdateInput): Promise<Comment>;
  delete(publicId: string): Promise<Comment>;
}
