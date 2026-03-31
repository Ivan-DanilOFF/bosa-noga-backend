import { getList } from "../models/categories/categories";
import type { RequestHandler } from "express";

export const getCategories: RequestHandler = (req, res) => {
  const categories = getList();
  res.json(categories);
};
