import { readFileByName } from "../utility.js";
import type { ICategory } from "./categories/types.js";
import type { IProduct } from "./products/types.js";

const categories = JSON.parse(readFileByName("categories.json")) as ICategory[];
const products = JSON.parse(readFileByName("products.json")) as IProduct[];
export { categories, products };
