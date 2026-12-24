import mongoose from "mongoose";

const  orderedItemsSchema = new mongoose.Schema({
    order_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "order",
        required: true
    },
    product_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "products",
        required: true
    },
    quantity: {
        type: Number,
        default: 1
    },
    price: {
        type: Number,
        required: true
    }
},
    { timestamps: true }
);

const OrderedItems = mongoose.model("orderedItems", orderedItemsSchema);

export default OrderedItems;