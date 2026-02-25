import { UsersRepository } from "@/repositories/users-repository";

export class GetUserUseCase {
  constructor(private usersRepository: UsersRepository) {}

  async execute(publicId: string) {
    const user = await this.usersRepository.findByPublicId(publicId);

    return { user };
  }
}
