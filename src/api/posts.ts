import { Hono } from "hono";

const app = new Hono();

const posts = [
  { id: 1, title: "Post One", description: "This is the first post." },
  { id: 2, title: "Post Two", description: "This is the second post." },
  { id: 3, title: "Post Three", description: "This is the third post." },
];

const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

app.get("/", async (c) => {
  // add delay
  await sleep(2000);

  return c.json(posts);
});

// create a new post
app.post("/", async (c) => {
  const newPost = await c.req.json();
  posts.push({ id: posts.length + 1, ...newPost });

  return c.json(newPost);
});

export default app;
