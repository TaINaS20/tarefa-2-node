# API REST - Usuários e Posts

API REST desenvolvida com Node.js, Fastify, Prisma e PostgreSQL para gerenciamento de usuários e posts.

## 📋 Requisitos Implementados

### Entidades

- ✅ **User** (id, publicId, nome, email, senha, foto, posts)
- ✅ **Post** (id, publicId, titulo, conteudo, created_at, userId)

### Funcionalidades Obrigatórias

- ✅ Criação de Usuário
- ✅ Criação de Post
- ✅ Leitura de Usuários (todos)
- ✅ Leitura de Posts (todos)
- ✅ Deleção de Usuário (com cascade delete de posts)
- ✅ Deleção de Post
- ✅ Atualização de Usuário
- ✅ Atualização de Post
- ✅ Leitura de Usuário específico
- ✅ Leitura de Post específico
- ✅ Leitura de Posts por Usuário

### Bônus Implementados

- ✅ **Autenticação JWT** - Sistema completo de login com senha hasheada
- ✅ **CORS** - Habilitado para requisições cross-origin

## 🚀 Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **TypeScript** - Tipagem estática
- **Fastify v5.7.4** - Framework web de alta performance
- **Prisma v7.4.1** - ORM para PostgreSQL
- **PostgreSQL** - Banco de dados relacional
- **@fastify/jwt** - Autenticação JWT
- **@fastify/cors** - Habilitação de CORS
- **bcryptjs** - Hash de senhas
- **Zod** - Validação de dados

## 📦 Instalação

### Pré-requisitos

- Node.js v18+
- PostgreSQL (rodando em Docker ou local)

### Passo a Passo

1. Clone o repositório:

```bash
git clone <url-do-repositorio>
cd tarefa-2-node
```

2. Instale as dependências:

```bash
npm install
```

3. Configure as variáveis de ambiente:
   Crie um arquivo `.env` na raiz:

```env
DATABASE_URL="postgresql://postgres:41920s2@localhost:5432/postgres"
NODE_ENV=dev
JWT_SECRET="sua-chave-super-secreta-aqui-12345"
```

4. Execute as migrações do banco:

```bash
npx prisma migrate deploy
```

5. Gere o Prisma Client:

```bash
npx prisma generate
```

6. Inicie o servidor:

```bash
npm run dev
```

O servidor estará rodando em `http://localhost:3333`

## 📚 Documentação da API

### Autenticação

#### Registrar Usuário

```http
POST /users
Content-Type: application/json

{
  "nome": "João Silva",
  "email": "joao@email.com",
  "senha": "senha123",
  "foto": "https://avatar.com/joao.jpg"
}
```

#### Login

```http
POST /users/login
Content-Type: application/json

{
  "email": "joao@email.com",
  "senha": "senha123"
}
```

**Resposta:**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "publicId": "uuid",
    "nome": "João Silva",
    "email": "joao@email.com"
  }
}
```

### Usuários

#### Listar Todos os Usuários

```http
GET /users
```

#### Buscar Usuário Específico

```http
GET /users/:publicId
```

#### Atualizar Usuário

```http
PUT /users/:publicId
Content-Type: application/json

{
  "nome": "João Silva Atualizado",
  "email": "joao.novo@email.com",
  "foto": "https://avatar.com/novo.jpg"
}
```

#### Deletar Usuário

```http
DELETE /users/:publicId
```

> **Nota:** Ao deletar um usuário, todos os seus posts são deletados automaticamente (CASCADE).

### Posts

#### Criar Post

```http
POST /posts
Content-Type: application/json

{
  "titulo": "Meu Primeiro Post",
  "conteudo": "Conteúdo do post aqui...",
  "userPublicId": "uuid-do-usuario"
}
```

#### Listar Todos os Posts

```http
GET /posts
```

#### Buscar Post Específico

```http
GET /posts/:publicId
```

#### Listar Posts de um Usuário

```http
GET /posts/user/:userPublicId
```

#### Atualizar Post

```http
PUT /posts/:publicId
Content-Type: application/json

{
  "titulo": "Título Atualizado",
  "conteudo": "Conteúdo atualizado"
}
```

#### Deletar Post

```http
DELETE /posts/:publicId
```

## 🧪 Testes

Execute o script de teste automatizado:

```bash
.\test-api.ps1
```

Este script testa todas as funcionalidades da API:

- ✅ Criação e autenticação de usuário
- ✅ CRUD completo de usuários
- ✅ CRUD completo de posts
- ✅ Busca de posts por usuário
- ✅ Cascade delete (deletar usuário remove seus posts)

## 🏗️ Arquitetura

O projeto segue o padrão **Use Cases** (Clean Architecture):

```
src/
├── app.ts                      # Configuração do Fastify
├── server.ts                   # Inicialização do servidor
├── http/
│   ├── routes.ts               # Rotas principais
│   └── controller/
│       ├── users/              # Controllers de usuários
│       └── posts/              # Controllers de posts
├── use-cases/                  # Regras de negócio
│   ├── users/                  # Use cases de usuários
│   ├── posts/                  # Use cases de posts
│   ├── factory/                # Factories para injeção de dependência
│   └── errors/                 # Erros customizados
├── repositories/               # Interfaces dos repositórios
│   └── prisma/                 # Implementações com Prisma
└── libs/
    └── prisma.ts               # Cliente Prisma
```

### Camadas

1. **Controllers** - Recebem requisições HTTP, validam dados com Zod
2. **Use Cases** - Implementam regras de negócio (hash de senha, autenticação)
3. **Repositories** - Abstração do acesso ao banco de dados
4. **Prisma** - ORM que acessa o PostgreSQL

### Segurança

- **Senhas hasheadas** com bcrypt (6 rounds)
- **JWT** para autenticação stateless
- **PublicId** - IDs UUID expostos publicamente (não expõe IDs internos)
- **Validação** com Zod em todas as rotas

## 📁 Estrutura do Banco de Dados

```prisma
model User {
  id        String   @id @default(uuid())
  publicId  String   @unique @default(uuid())
  nome      String
  email     String   @unique
  senha     String
  foto      String?
  posts     Post[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Post {
  id         String   @id @default(uuid())
  publicId   String   @unique @default(uuid())
  titulo     String
  conteudo   String
  created_at DateTime @default(now())
  userId     String
  user       User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}
```

## 🔒 Variáveis de Ambiente

Crie um arquivo `.env`:

```env
# Database
DATABASE_URL="postgresql://usuario:senha@localhost:5432/database"

# Environment
NODE_ENV=dev

# JWT
JWT_SECRET="sua-chave-secreta-aqui"
```

## 📝 Scripts Disponíveis

```bash
# Desenvolvimento (com hot reload)
npm run dev

# Build
npm run build

# Migrações
npx prisma migrate dev        # Criar nova migração
npx prisma migrate deploy     # Aplicar migrações
npx prisma migrate reset      # Resetar banco

# Prisma Client
npx prisma generate          # Gerar cliente

# Prisma Studio (GUI)
npx prisma studio
```

## ✅ Status do Projeto

**TAREFA 100% COMPLETA**

| Requisito                  | Status      |
| -------------------------- | ----------- |
| Entidades User e Post      | ✅ Completo |
| CRUD de Usuários           | ✅ Completo |
| CRUD de Posts              | ✅ Completo |
| Leitura por relacionamento | ✅ Completo |
| Autenticação JWT (Bônus)   | ✅ Completo |
| CORS (Bônus)               | ✅ Completo |
| Testes Automatizados       | ✅ Completo |

## 🎯 Melhorias Futuras (Não Obrigatórias)

- [ ] Middleware de autenticação para rotas protegidas
- [ ] Refresh tokens
- [ ] Upload real de fotos (S3, Cloudinary)
- [ ] Paginação nas listagens
- [ ] Rate limiting
- [ ] Documentação Swagger/OpenAPI

## 👤 Autor

Desenvolvido como parte da tarefa de Node.js.

## 📄 Licença

Este projeto está sob a licença MIT.
