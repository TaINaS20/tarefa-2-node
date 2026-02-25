import { FastifyInstance } from "fastify";
import { usersRoutes } from "./controller/users/users.routes";
import { postsRoutes } from "./controller/posts/posts.routes";

export async function routes(app: FastifyInstance) {
  app.register(usersRoutes, {
    prefix: "/users",
  });

  app.register(postsRoutes, {
    prefix: "/posts",
  });
}
