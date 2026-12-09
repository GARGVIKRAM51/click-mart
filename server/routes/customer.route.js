import express from "express";
import verifyToken from "../middleware/verify.middleware.js";
import { productsList, getProductDetails, upsertCart, getCart } from "../controllers/customer.controllers.js";

const router = express.Router();

router.post("/products-list", verifyToken, productsList)
router.get("/get-product-details/:id", verifyToken, getProductDetails)
router.post("/upsert-to-cart", verifyToken, upsertCart)
router.get("/get-cart", verifyToken, getCart);

export default router;