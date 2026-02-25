import { UsersRepository } from "@/repositories/users-repository";
import { ResourceNotFoundError } from "../errors/resource-not-found-error";

export class DeleteUserUseCase {
  constructor(private usersRepository: UsersRepository) {}

  async execute(publicId: string) {
    const user = await this.usersRepository.findByPublicId(publicId);

    if (!user) {
      throw new ResourceNotFoundError();
    }

    await this.usersRepository.delete(publicId);
  }
}
