import { products } from "../__loaddatabase";
import type { IProduct } from "./types";
import type { Request } from "express";

const topSaleIds = [66, 65, 73];
const moreCount = 6;

const productBasicMapper = (item: IProduct) => ({
  id: item.id,
  category: item.category,
  title: item.title,
  price: item.price,
  images: item.images,
});

export const getListTopSales = () => {
  return products
    .filter(({ id }) => topSaleIds.includes(id))
    .map(productBasicMapper);
};

export const getList = (query: Request["query"]) => {
  const categoryId = Number(query.categoryId ?? 0);
  const offset = Number(query.offset ?? 0);
  const q = String(query.q ?? "")
    .trim()
    .toLowerCase();

  return products
    .filter(({ category }) => categoryId === 0 || category === categoryId)
    .filter(
      ({ title, color }) =>
        title.toLowerCase().includes(q) || color.toLowerCase() === q,
    )
    .slice(offset, offset + moreCount)
    .map(productBasicMapper);
};

export const getItem = (id: number) => {
  return products.find((item) => item.id === id);
};
