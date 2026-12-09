import mongoose from "mongoose";

const cartSchema = mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    product_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product"
    },
    quantity: {
        type: Number,
        default: 1
    }
},
    { timestamps: true }
);
const Cart = mongoose.model("cart", cartSchema);

export default Cart;