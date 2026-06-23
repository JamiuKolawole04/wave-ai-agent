import { Hono } from "hono";
import { handle } from "hono/vercel";
import { HTTPException } from "hono/http-exception";

import { noteRoute } from "./note";
import { chatRoute } from "./chat";
import { subscriptionRoute } from "./subscription";

export const runtime = "nodejs";

const app = new Hono();

app.onError((err, c) => {
  if (err instanceof HTTPException) {
    return err.getResponse();
  }

  return c.json({
    error: "Internal error",
  });
});

const routes = app
  .basePath("/api")
  .route("/note", noteRoute)
  .route("/chat", chatRoute)
  .route("/subscription", subscriptionRoute);

routes.get("/", (c) => {
  return c.json({
    message: "Hello from Wave AI",
  });
});

export type AppType = typeof routes;

export const GET = handle(app);
export const POST = handle(app);
export const PATCH = handle(app);
export const PUT = handle(app);
export const DELETE = handle(app);
