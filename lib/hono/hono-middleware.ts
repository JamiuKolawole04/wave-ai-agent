import { HTTPException } from "hono/http-exception";
import { createMiddleware } from "hono/factory";

import { auth } from "../auth";

type Env = {
  Variables: {
    user: {
      id: string;
      name: string;
      email: string;
      emailVerified: boolean;
      createdAt: Date;
      updatedAt: Date;
    };
  };
};

export const getAuthUser = createMiddleware<Env>(async (c, next) => {
  try {
    const session = await auth.api.getSession({
      headers: c.req.raw.headers,
    });
    if (!session) {
      throw new HTTPException(401, { message: "unauthorized" });
    }
    c.set("user", session.user);
    await next();
  } catch (error) {
    console.log(error);
    throw new HTTPException(401, { message: "unauthorized" });
  }
});
