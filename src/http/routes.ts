import { FastifyInstance } from "fastify";
import { usersRoutes } from "./controller/users/users.routes";
import { postsRoutes } from "./controller/posts/posts.routes";
import { commentsRoutes } from "./controller/comments/comments.routes";
import { likesRoutes } from "./controller/likes/likes.routes";

export async function routes(app: FastifyInstance) {
  app.register(usersRoutes, {
    prefix: "/users",
  });

  app.register(postsRoutes, {
    prefix: "/posts",
  });

  app.register(commentsRoutes, {
    prefix: "/comments",
  });

  app.register(likesRoutes, {
    prefix: "/likes",
  });
}
