import { Hono } from "hono";
import { logger } from "hono/logger";
import { cors } from "hono/cors";
import api from "./api";

const app = new Hono();

app.use("*", cors({ origin: "*" }));
app.use(logger());

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.route("/api", api);

// add api routes

export default {
  port: process.env.PORT || 4000,
  fetch: app.fetch,
};
