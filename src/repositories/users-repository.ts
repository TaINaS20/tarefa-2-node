import { User, Prisma } from "@prisma/client";

export interface UsersRepository {
  create(data: Prisma.UserCreateInput): Promise<User>;
  findAll(): Promise<User[]>;
  findById(publicId: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  findByPublicId(publicId: string): Promise<User | null>;
  update(publicId: string, data: Prisma.UserUpdateInput): Promise<User>;
  delete(publicId: string): Promise<User>;
}
