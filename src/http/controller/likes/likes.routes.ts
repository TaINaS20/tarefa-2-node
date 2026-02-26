import { FastifyInstance } from "fastify";
import { createLike } from "./create-like.controller";
import { deleteLike } from "./delete-like.controller";
import { getLikeController } from "./get-like.controller";
import { getLikesController } from "./get-likes.controller";
import { getLikesByPostController } from "./get-likes-by-post.controller";
import { getLikesByCommentController } from "./get-likes-by-comment.controller";
import { getLikesByUserController } from "./get-likes-by-user.controller";
import { verifyJWT } from "@/http/middlewares/verify-jwt";

export async function likesRoutes(app: FastifyInstance) {
  app.get("/", getLikesController);
  app.get("/:publicId", getLikeController);
  app.get("/post/:publicId", getLikesByPostController);
  app.get("/comment/:publicId", getLikesByCommentController);
  app.get("/user/:publicId", getLikesByUserController);
  app.post("/", { preHandler: [verifyJWT] }, createLike);
  app.delete("/:publicId", { preHandler: [verifyJWT] }, deleteLike);
}
