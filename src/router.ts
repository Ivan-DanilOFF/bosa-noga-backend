import { Router } from "express";
import { getTopSales, getProducts, getProduct } from "./controllers/products";
import { getCategories } from "./controllers/categories";
import { createOrder } from "./controllers/order";
import { validate } from "./middleware/validation";
import { orderSchema } from "./models/order/schema";

const router = Router();

router.get("/categories", getCategories);
router.get("/top-sales", getTopSales);
router.get("/items", getProducts);
router.get("/items/:id", getProduct);
router.post("/order", validate(orderSchema), createOrder)

export default router;
