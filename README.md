# API REST - Rede Social

API REST desenvolvida com Node.js, Fastify, Prisma e PostgreSQL implementando um sistema de rede social com usuários, posts, comentários e likes.

##  Tecnologias

- Node.js + TypeScript
- Fastify (framework web)
- Prisma (ORM)
- PostgreSQL
- JWT (autenticação)
- Bcrypt (hash de senhas)
- Zod (validação)

##  Instalação

```bash
# Instalar dependências
npm install

# Configurar .env
DATABASE_URL="postgresql://user:pass@localhost:5432/db"
JWT_SECRET="sua-chave-secreta"

# Rodar migrations
npx prisma migrate deploy
npx prisma generate

# Iniciar servidor
npm run dev
```

Servidor em `http://localhost:3333`

##  Funcionalidades

**29 endpoints implementados:**

**Users** (6 rotas)
- POST /users - Criar usuário
- POST /users/login - Login (gera token JWT)
- GET /users - Listar todos
- GET /users/:publicId - Buscar específico
- PUT /users/:publicId  - Atualizar
- DELETE /users/:publicId  - Deletar

**Posts** (6 rotas)
- POST /posts  - Criar post
- GET /posts - Listar todos
- GET /posts/:publicId - Buscar específico
- GET /posts/user/:userPublicId - Posts por usuário
- PUT /posts/:publicId  - Atualizar
- DELETE /posts/:publicId  - Deletar

**Comments** (7 rotas)
- POST /comments  - Criar comentário
- GET /comments - Listar todos
- GET /comments/:publicId - Buscar específico
- GET /comments/post/:publicId - Comentários por post
- GET /comments/user/:publicId - Comentários por usuário
- PUT /comments/:publicId  - Atualizar
- DELETE /comments/:publicId  - Deletar

**Likes** (7 rotas)
- POST /likes  - Criar like (post OU comentário)
- GET /likes/:publicId - Buscar específico
- GET /likes/post/:publicId - Likes por post
- GET /likes/comment/:publicId - Likes por comentário
- GET /likes/user/:publicId - Likes por usuário
- DELETE /likes/:publicId  - Deletar

>  = Requer JWT no header: `Authorization: Bearer {token}`

##  Arquitetura

Clean Architecture com camadas:

```
src/
 http/controller/    # Controllers
 use-cases/          # Regras de negócio
 repositories/       # Acesso ao banco
 libs/prisma.ts
```

**Fluxo:** Controllers  Use Cases  Repositories  Prisma

##  Entidades

- **User** - Usuários
- **Post** - Posts (1 user, N comments, N likes)
- **Comment** - Comentários (1 user, 1 post, N likes)
- **Like** - Likes (1 user, 1 post OU 1 comment)

**Cascade Delete:** Deletar user  deleta posts/comments/likes dele

##  Requisitos Atendidos

-  4 entidades (User, Post, Comment, Like)
-  Autenticação JWT completa
-  Middleware proteção de rotas
-  userId do token (não do body)
-  CRUD completo de todas entidades
-  Leituras por relacionamento
-  Validação Zod
-  Clean Architecture
-  Cascade delete
