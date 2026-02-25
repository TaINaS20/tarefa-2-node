import { PostsRepository } from "@/repositories/posts-repository";
import { ResourceNotFoundError } from "../errors/resource-not-found-error";

interface UpdatePostRequest {
  publicId: string;
  titulo?: string;
  conteudo?: string;
}

export class UpdatePostUseCase {
  constructor(private postsRepository: PostsRepository) {}

  async execute({ publicId, titulo, conteudo }: UpdatePostRequest) {
    const post = await this.postsRepository.findById(publicId);

    if (!post) {
      throw new ResourceNotFoundError();
    }

    const updateData: any = {};
    if (titulo) updateData.titulo = titulo;
    if (conteudo) updateData.conteudo = conteudo;

    const updatedPost = await this.postsRepository.update(publicId, updateData);

    return { post: updatedPost };
  }
}
