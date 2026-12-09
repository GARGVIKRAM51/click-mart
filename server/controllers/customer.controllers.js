import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";

export const productsList = async (req, res) => {
    try {
        const { category, subCategory, priceRange, searchQuery } = req.body;
        let filter = {status: "Active"};
        if (category) {
            filter.category = category;
        }
        if (subCategory) {
            filter.subCategory = subCategory;
        }
        if (priceRange) {
            filter.price = { $gte: priceRange[0], $lte: priceRange[1] };
        }
        if (searchQuery) {
            filter.name = { $regex: searchQuery, $options: "i" };
        }

        const products = await Product.find(filter);
        res.status(200).json({
            total: products.length,
            data: products
        });
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const getProductDetails = async (req, res) => {
    try {
        const productId = req.params.id;
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json(product);
    } catch (error) {
        console.error("Error fetching product details:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const upsertCart = async (req, res) => {
    console.log(req.body)
    try {
        const {product_id, quantity } = req.body;  
        const user_id = req.user._id;
        

        // Validate input
        if (!user_id || !product_id) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        // delete cart item if quantity is 0
        if (quantity === 0) {
            const deletedItem = await Cart.findOneAndDelete({user_id : user_id, product_id : product_id});
            if (!deletedItem) {
                return res.status(404).json({ message: "Item not found" });
            }
            return res.status(200).json({ message: "Item removed from cart successfully" });
        }

        // Check if the cart exists
        const cartItem = await Cart.findOneAndUpdate({user_id : user_id, product_id : product_id},{quantity : quantity},{ upsert: true, new : true });
        if (!cartItem) {
            return res.status(404).json({ message: "Item not found" });
        }

        // Add to cart logic here (e.g., create a new cart item or update existing one)
        // Assuming you have a Cart model and logic to handle adding items to the cart

        res.status(200).json({ message: "Item added to cart successfully", data : cartItem });
    } catch (error) {
        console.error("Error adding Item to cart:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const getCart = async (req, res) => {
    try {
        const user_id = req.user._id;
        const cartItems = await Cart.find({ user_id });
        res.status(200).json({ data: cartItems });
    } catch (error) {
        console.error("Error fetching cart items:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};