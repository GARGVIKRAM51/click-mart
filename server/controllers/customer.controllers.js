import Product from "../models/product.model.js";

export const productsList = async (req, res) => {
    try {
        const { category, subCategory, priceRange, searchQuery } = req.body;
        let filter = {};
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