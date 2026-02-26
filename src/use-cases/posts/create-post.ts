import { PostsRepository } from "@/repositories/posts-repository";
import { UsersRepository } from "@/repositories/users-repository";
import { ResourceNotFoundError } from "../errors/resource-not-found-error";

interface CreatePostRequest {
  titulo: string;
  conteudo: string;
  userId: string;
}

export class CreatePostUseCase {
  constructor(
    private postsRepository: PostsRepository,
    private usersRepository: UsersRepository,
  ) {}

  async execute({ titulo, conteudo, userId }: CreatePostRequest) {
    const user = await this.usersRepository.findByPublicId(userId);

    if (!user) {
      throw new ResourceNotFoundError();
    }

    const post = await this.postsRepository.create({
      titulo,
      conteudo,
      user: {
        connect: { id: user.id },
      },
    });

    return { post };
  }
}
