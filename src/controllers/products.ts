import { getList, getListTopSales, getItem } from "../models/products/products";
import type { RequestHandler } from "express";

export const getTopSales: RequestHandler = (req, res)=> {
  const topSales = getListTopSales();
  res.json(topSales);
};
export const getProducts: RequestHandler = (req, res) => {
  const products = getList(req.query);
  res.json(products);
};
export const getProduct: RequestHandler = (req, res) => {
  const id = Number(req.params.id);
  const product = getItem(id);
  res.json(product);
};
