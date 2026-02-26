import { FastifyInstance } from "fastify";
import { verifyJWT } from "@/http/middlewares/verify-jwt";

import { createComment } from "./create-comment.controller";
import { deleteComment } from "./delete-comment.controller";
import { updateComment } from "./update-comment.controller";
import { getCommentController } from "./get-comment.controller";
import { getCommentsController } from "./get-comments.controller";
import { getCommentByPostController } from "./get-comments-by-post.controller";
import { getCommentByUserController } from "./get-comments-by-user.controller";

export async function commentsRoutes(app: FastifyInstance) {
  app.get("/", getCommentsController);
  app.get("/:publicId", getCommentController);
  app.get("/post/:publicId", getCommentByPostController);
  app.get("/user/:publicId", getCommentByUserController);

  app.post("/", { preHandler: [verifyJWT] }, createComment);
  app.put("/:publicId", { preHandler: [verifyJWT] }, updateComment);
  app.delete("/:publicId", { preHandler: [verifyJWT] }, deleteComment);
}
