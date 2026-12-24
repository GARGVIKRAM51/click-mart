import React, { useEffect, useState } from "react";
import axios from "axios";
import { SERVER_URL } from "../../config/config";

const Orders = () => {
  const token = localStorage.getItem("token");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${SERVER_URL}/customer/get-orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setOrders(res.data.data || []);
    } catch (error) {
      console.log("Error fetching orders:", error.response);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [token]);

  if (loading) {
    return <div className="p-6 text-gray-600">Loading your orders...</div>;
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">My Orders</h1>

      {orders.length === 0 ? (
        <p className="text-gray-500">You have not placed any orders yet.</p>
      ) : (
        <div className="flex flex-col gap-6">
          {orders.map((order) => (
            <div
              key={order._id}
              className="border-2 rounded-lg p-4 shadow-sm bg-white"
            >
              {/* Order Header */}
              <div className="flex justify-between items-center border-b pb-3 mb-3">
                <div>
                  <p className="text-sm text-gray-500">
                    Order ID: <span className="font-mono text-gray-800">{order._id}</span>
                  </p>
                  {order.createdAt && (
                    <p className="text-xs text-gray-400">
                      Placed on: {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <span className="px-3 py-1 text-sm font-medium rounded-full bg-blue-100 text-blue-700 capitalize">
                    {order.status || "Pending"}
                  </span>
                </div>
              </div>

              {/* Order Items List */}
              <div className="flex flex-col gap-3 mb-4">
                {order.items?.map((item, index) => (
                  <div
                    key={item._id || index}
                    className="flex justify-between items-center text-sm"
                  >
                    <div className="flex items-center gap-3">
                      {item.product_id?.image_url && (
                        <img
                          src={item.product_id.image_url}
                          alt={item.product_id.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                      )}
                      <div>
                        <p className="font-medium">
                          {item.product_id?.PName || `Product ID: ${item.product_id?._id}`}
                        </p>
                        <p className="text-gray-500">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="font-medium">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Order Footer */}
              <div className="flex justify-between items-center border-t pt-3 text-sm">
                <div className="text-gray-600">
                  <p>
                    Payment Method:{" "}
                    <span className="font-medium uppercase">
                      {order.payment_method}
                    </span>
                  </p>
                  {order.address_id?.street && (
                    <p className="text-xs text-gray-500 mt-1">
                      Deliver to: {order.address_id.street}, {order.address_id.city},{" "}
                      {order.address_id.state} - {order.address_id.zipCode}
                    </p>
                  )}
                </div>
                <p className="text-base font-semibold">
                  Total: ${order.total_price}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
