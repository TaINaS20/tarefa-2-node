import { FastifyInstance } from "fastify";
import { verifyJWT } from "@/http/middlewares/verify-jwt";

import { createPost } from "./create-post.controller";
import { getPosts } from "./get-posts.controller";
import { getPost } from "./get-post.controller";
import { updatePost } from "./update-post.controller";
import { deletePost } from "./delete-post.controller";
import { getPostsByUser } from "./gat-pots-by-user.controller";

export async function postsRoutes(app: FastifyInstance) {
  app.post("/", { preHandler: [verifyJWT] }, createPost);
  app.get("/", getPosts);
  app.get("/:publicId", getPost);
  app.get("/user/:userPublicId", getPostsByUser);
  app.put("/:publicId", { preHandler: [verifyJWT] }, updatePost);
  app.delete("/:publicId", { preHandler: [verifyJWT] }, deletePost);
}
