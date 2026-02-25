import Fastify from "fastify";
import fastifyJwt from "@fastify/jwt";
import fastifyCors from "@fastify/cors";
import { routes } from "./http/routes";

export const app = Fastify();

app.register(fastifyCors, {
  origin: true, // Permite todas as origens (em produção, especifique os domínios permitidos)
  credentials: true,
});

app.register(fastifyJwt, {
  secret: process.env.JWT_SECRET || "supersecret",
});

app.register(routes);
