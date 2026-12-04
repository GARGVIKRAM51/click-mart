import express from "express";
import verifyToken from "../middleware/verify.middleware.js";
import { productsList, getProductDetails } from "../controllers/customer.controllers.js";

const router = express.Router();

router.post("/products-list", verifyToken, productsList)
router.get("/get-product-details/:id", verifyToken, getProductDetails)

export default router;