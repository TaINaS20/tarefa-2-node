import { UsersRepository } from "@/repositories/users-repository";
import { hash } from "bcryptjs";

interface RegisterRequest {
  nome: string;
  email: string;
  senha: string;
  foto?: string;
}

export class RegisterUseCase {
  constructor(private usersRepository: UsersRepository) {}

  async execute({ nome, email, senha, foto }: RegisterRequest) {
    const hashedPassword = await hash(senha, 6);

    const user = await this.usersRepository.create({
      nome,
      email,
      senha: hashedPassword,
      foto,
    });

    return { user };
  }
}
