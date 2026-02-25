import { UsersRepository } from "@/repositories/users-repository";
import { ResourceNotFoundError } from "../errors/resource-not-found-error";
import { hash } from "bcryptjs";

interface UpdateUserRequest {
  publicId: string;
  nome?: string;
  email?: string;
  senha?: string;
  foto?: string;
}

export class UpdateUserUseCase {
  constructor(private usersRepository: UsersRepository) {}

  async execute({ publicId, nome, email, senha, foto }: UpdateUserRequest) {
    const user = await this.usersRepository.findByPublicId(publicId);

    if (!user) {
      throw new ResourceNotFoundError();
    }

    const updateData: any = {};
    if (nome) updateData.nome = nome;
    if (email) updateData.email = email;
    if (senha) updateData.senha = await hash(senha, 6);
    if (foto !== undefined) updateData.foto = foto;

    const updatedUser = await this.usersRepository.update(publicId, updateData);

    return { user: updatedUser };
  }
}
