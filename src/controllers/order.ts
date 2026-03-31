import type { RequestHandler } from "express";

export const createOrder: RequestHandler = (req, res) => {
  res.status(201).json({ message: "Order created successfully" });
};
