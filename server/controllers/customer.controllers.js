import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";
import Address from "../models/address.model.js";
import Order from "../models/order.model.js";
import OrderedItems from "../models/orderedItems.model.js";

export const productsList = async (req, res) => {
    try {
        const { ids, category, subCategory, priceRange, searchQuery } = req.body;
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

        if (ids && Array.isArray(ids)) {
            filter._id = { $in: ids };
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

export const removeFromCart = async (req, res) => {
    try {
        const user_id = req.user._id;
        const productId = req.params.productId;

        // Validate input
        if (!user_id || !productId) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        // Remove the item from the cart
        const deletedItem = await Cart.findOneAndDelete({ user_id: user_id, product_id: productId });
        if (!deletedItem) {
            return res.status(404).json({ message: "Item not found in cart" });
        }

        res.status(200).json({ message: "Item removed from cart successfully" });
    } catch (error) {
        console.error("Error removing item from cart:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const addAddress = async (req, res) => {
    try {
        const user_id = req.user._id;
        const { street, city, state, zipCode, country } = req.body;

        // Validate input
        if (!user_id || !street || !city || !state || !zipCode) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        // Create a new address
        const newAddress = new Address({
            user_id,
            street,
            city,
            state,
            zipCode
        });

        await newAddress.save();

        res.status(201).json({ message: "Address added successfully", data: newAddress });
    } catch (error) {
        console.error("Error adding address:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};
export const getAddress = async (req, res) => {
    try {
        const user_id = req.user._id;
        const addressId = req.params.addressId;

        // Validate input
        if (!user_id || !addressId) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        // Fetch the address
        const address = await Address.findOne({ _id: addressId, user_id });
        if (!address) {
            return res.status(404).json({ message: "Address not found" });
        }

        res.status(200).json({ data: address });
    } catch (error) {
        console.error("Error fetching address:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const updateAddress = async (req, res) => {
    try {
        const user_id = req.user._id;
        const addressId = req.params.addressId;
        const { street, city, state, zipCode, country } = req.body;

        // Validate input
        if (!user_id || !addressId || !street || !city || !state || !zipCode || !country) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        // Update the address
        const updatedAddress = await Address.findOneAndUpdate(
            { _id: addressId, user_id },
            { street, city, state, zipCode, country },
            { new: true }
        );

        if (!updatedAddress) {
            return res.status(404).json({ message: "Address not found" });
        }

        res.status(200).json({ message: "Address updated successfully", data: updatedAddress });
    } catch (error) {
        console.error("Error updating address:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const deleteAddress = async (req, res) => {
    try {
        const user_id = req.user._id;
        const addressId = req.params.addressId;

        // Validate input
        if (!user_id || !addressId) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        // Delete the address
        const deletedAddress = await Address.findOneAndDelete({ _id: addressId, user_id });
        if (!deletedAddress) {
            return res.status(404).json({ message: "Address not found" });
        }

        res.status(200).json({ message: "Address deleted successfully" });
    } catch (error) {
        console.error("Error deleting address:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const getAddressList = async (req, res) => {
    try {
        const user_id = req.user._id;
        const addresses = await Address.find({ user_id });
        res.status(200).json({ data: addresses });
    } catch (error) {
        console.error("Error fetching addresses:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const createOrder = async (req, res) => {
    try {
        const user_id = req.user._id;
        const { items, address_id, total_price, payment_method } = req.body;

        // Validate input
        if (!user_id || !items || !address_id || !total_price || !payment_method) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        // Create a new order
        const newOrder = new Order({
            user_id,
            address_id,
            total_price,
            payment_method
        });

        await newOrder.save();

        // Create ordered items
        const orderedItems = items.map(item => ({
            order_id: newOrder._id,
            product_id: item.product_id,
            quantity: item.quantity,
            price: item.price
        }));

        await OrderedItems.insertMany(orderedItems);

        // 2. Remove all cart entries for this user in MongoDB
        await Cart.deleteMany({ user_id: user_id });

        res.status(201).json({ message: "Order created successfully", data: newOrder });
    } catch (error) {
        console.error("Error creating order:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};


export const getOrders = async (req, res) => {
  try {
    const user_id = req.user._id; // From your auth middleware

   // 1. Fetch orders for the user and populate the linked address
        const orders = await Order.find({ user_id: user_id })
            .populate("address_id")
            .sort({ createdAt: -1 })
            .lean(); // Converts Mongoose documents to plain JS objects so you can attach items

        // 2. Fetch ordered items for each order and populate product details
        const ordersWithItems = await Promise.all(
            orders.map(async (order) => {
                const items = await OrderedItems.find({ order_id: order._id })
                    .populate("product_id", "PName price image_url"); // Select needed product fields

                return {
                    ...order,
                    items,
                };
            })
        );

    res.status(200).json({
      success: true,
      data: ordersWithItems,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};