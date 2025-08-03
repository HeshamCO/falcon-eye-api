import { Hono } from "hono";
import { getPrisma } from "../plugins/prisma";
import type { HonoApp } from "../types/HonoAppType";

const app = new Hono<HonoApp>();

const posts = [
  { id: 1, title: "Post One", description: "This is the first post." },
  { id: 2, title: "Post Two", description: "This is the second post." },
  { id: 3, title: "Post Three", description: "This is the third post." },
];

const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

app.get("/", async (c) => {
  const prisma = getPrisma(c.env.DATABASE_URL);
  const allPosts = await prisma.post.findMany();
  console.log({ allPosts });

  return c.json(posts);
});

// create a new post
app.post("/", async (c) => {
  const newPost = await c.req.json();
  posts.push({ id: posts.length + 1, ...newPost });

  return c.json(newPost);
});

export default app;
