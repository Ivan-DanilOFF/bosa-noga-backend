import type { RequestHandler } from "express";
import type { z } from "zod";

export const validate = (schema: z.ZodObject): RequestHandler => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const errors = result.error.issues;
      res.status(422).json({ message: "Invalid request body", errors });
      return;
    }
    req.body = result.data;
    next();
  };
};
