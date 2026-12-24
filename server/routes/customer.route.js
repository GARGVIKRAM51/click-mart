import express from "express";
import verifyToken from "../middleware/verify.middleware.js";
import { productsList, getProductDetails, upsertCart, getCart, removeFromCart, addAddress, getAddress, updateAddress, deleteAddress, getAddressList, createOrder, getOrders} from "../controllers/customer.controllers.js";

const router = express.Router();

router.post("/products-list", verifyToken, productsList)
router.get("/get-product-details/:id", verifyToken, getProductDetails);
router.post("/upsert-to-cart", verifyToken, upsertCart)
router.get("/get-cart", verifyToken, getCart);
router.delete("/remove-from-cart/:productId", verifyToken, removeFromCart);
router.post("/add-address", verifyToken, addAddress);
router.get("/get-address/:addressId", verifyToken, getAddress);
router.post("/update-address/:addressId", verifyToken, updateAddress);
router.delete("/delete-address/:addressId", verifyToken, deleteAddress);
router.get("/get-address-list", verifyToken, getAddressList);
router.post("/create-order", verifyToken, createOrder);
router.get("/get-orders",verifyToken, getOrders)

export default router;