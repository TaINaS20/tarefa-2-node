import { FastifyInstance } from "fastify";
import { verifyJWT } from "@/http/middlewares/verify-jwt";

import { createUser } from "./create-users.controller";
import { getUsers } from "./get-users.controller";
import { getUser } from "./get-user.controller";
import { updateUser } from "./update-user.controller";
import { deleteUser } from "./delete-user.controller";
import { authenticate } from "./authenticate.controller";

export async function usersRoutes(app: FastifyInstance) {
  app.post("/", createUser);
  app.post("/login", authenticate);
  app.get("/", getUsers);
  app.get("/:publicId", getUser);
  app.put("/:publicId", { preHandler: [verifyJWT] }, updateUser);
  app.delete("/:publicId", { preHandler: [verifyJWT] }, deleteUser);
}
