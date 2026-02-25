import { FastifyInstance } from "fastify";

import { createPost } from "./create-post.controller";
import { getPosts } from "./get-posts.controller";
import { getPost } from "./get-post.controller";
import { updatePost } from "./update-post.controller";
import { deletePost } from "./delete-post.controller";
import { getPostsByUser } from "./gat-pots-by-user.controller";

export async function postsRoutes(app: FastifyInstance) {
  app.post("/", createPost);
  app.get("/", getPosts);
  app.get("/:publicId", getPost);
  app.get("/user/:userPublicId", getPostsByUser);
  app.put("/:publicId", updatePost);
  app.delete("/:publicId", deletePost);
}
