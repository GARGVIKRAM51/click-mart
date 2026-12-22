import React, { useEffect, useState } from "react";
import axios from "axios";
import { SERVER_URL } from "../../config/config";
import { useGlobalContext } from "../context/GlobalContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const token = localStorage.getItem("token");
  const [products, setProducts] = useState([]);
  const [address, setAddress] = useState([]);
  const { cartItems, setCartItems } = useGlobalContext();
  const [selectAddress, setSelectAddress] = useState({});
  const navigate = useNavigate();

  const fetchCart = async () => {
    try {
      const res = await axios.get(`${SERVER_URL}/customer/get-cart`, {
        headers: {
          Authorization: `Bearer ${token} `,
        },
      });
      console.log(res);
      const cartData = res.data.data;
      const quantitiesMap = {};
      cartData.forEach((item) => {
        quantitiesMap[item.product_id] = item.quantity;
      });
      setCartItems(quantitiesMap);

      // fetch product details for the items in the cart
      const ids = Object.keys(quantitiesMap);
      const resProducts = await axios.post(
        `${SERVER_URL}/customer/products-list`,
        { ids },
        {
          headers: {
            Authorization: `Bearer ${token} `,
          },
        },
      );
      const productData = resProducts.data.data;
      const products = productData.map((product) => ({
        ...product,
        quantity: quantitiesMap[product._id] || 0,
      }));
      setProducts(products);

      // fetch user Address
      const resAddress = await axios.get(
        `${SERVER_URL}/customer/get-address-list`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      if (resAddress.data.data.length > 0) {
        setAddress(resAddress.data.data);
      }
    } catch (error) {
      console.log(error.response);
    }
  };
  useEffect(() => {
    fetchCart();
  }, [token]);

  const upseartCart = async (id, quantity) => {
    console.log(id, quantity);
    if (quantity < 0) {
      return;
    }
    try {
      const data = { product_id: id, quantity: quantity };

      const res = await axios.post(
        `${SERVER_URL}/customer/upsert-to-cart`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      if (quantity === 0) {
        const updatedQuantities = { ...cartItems };
        delete updatedQuantities[id];
        setCartItems(updatedQuantities);
      } else {
        setCartItems({ ...cartItems, [id]: quantity });
      }
      console.log(res);
    } catch (error) {
      console.log(error.response);
    }
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setSelectAddress((prev) => {
      const { _id, ...rest } = prev; // Removes _id when any field is edited
      return {
        ...rest,
        [name]: value,
      };
    });
  };

  const handlePlaceOrder = async () => {
    // 1. Check object keys instead of .length
    if (Object.keys(selectAddress).length === 0 || !selectAddress.street) {
      alert("Please enter or select a valid address");
      return;
    }

    if (Object.keys(cartItems).length === 0) {
      alert("Must add at least one item to cart");
      return; // Stop execution if cart is empty
    }

    let finalAddressId = selectAddress._id;

    // 2. Save new address and capture its new _id
    if (!finalAddressId) {
      try {
        const data = {
          street: selectAddress.street,
          city: selectAddress.city,
          state: selectAddress.state,
          zipCode: selectAddress.zipCode,
        };

        const resAddress = await axios.post(
          `${SERVER_URL}/customer/add-address`,
          data,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        // Adjust this path depending on whether your API returns the new object or the updated array
        const savedData = resAddress.data.data;
        if (Array.isArray(savedData) && savedData.length > 0) {
          setAddress(savedData);
          finalAddressId = savedData[savedData.length - 1]._id;
        } else if (savedData?._id) {
          finalAddressId = savedData._id;
        }
      } catch (error) {
        console.log("Address save error:", error.response);
        return; // Stop order if address creation failed
      }
    }

    // 3. Convert cartItems object into the required array format
    try {
      const items = Object.entries(cartItems).map(([id, unit]) => {
        const pro = products.find((p) => p._id === id);
        return {
          product_id: id,
          quantity: unit,
          price: pro ? pro.price : 0,
        };
      });

      const orderData = {
        items: items,
        address_id: finalAddressId,
        total_price: products.reduce(
          (total, product) =>
            total + product.price * (cartItems[product._id] || 0),
          0,
        ),
        payment_method: "cod",
      };

      const res = await axios.post(
        `${SERVER_URL}/customer/create-order`,
        orderData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      navigate("/products");
      alert(res.data.message);
    } catch (error) {
      console.log("Order error:", error.response);
    }
  };

  return (
    <div>
      <div className="grid grid-cols-2">
        <div name="cart" className="p-6">
          {Object.keys(cartItems).length > 0 ? (
            Object.keys(cartItems).map((id) => {
              const item = { product_id: id, quantity: cartItems[id] };
              const product = products.find((p) => p._id === item.product_id);
              if (!product) {
                return null;
              }
              return (
                <div
                  key={item.product_id}
                  className="flex justify-between items-center gap-2 border-b-2 p-2"
                >
                  <div className="flex gap-2 items-center">
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div>
                      <h1 className="font-medium">{product.name}</h1>
                      <p className="text-gray-500">Price: ${product.price}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 items-center">
                    <button
                      className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                      onClick={() =>
                        upseartCart(item.product_id, item.quantity - 1)
                      }
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                      onClick={() =>
                        upseartCart(item.product_id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <p>Your cart is empty.</p>
          )}
          <div className="flex justify-between items-center p-4 w-3xl">
            <div name="summary" className="flex flex-col gap-2 w-1/3">
              <h1 className="font-medium">Order Summary</h1>
              <p>Total Items: {Object.keys(cartItems).length}</p>
              <p>
                Total Price: $
                {products.reduce(
                  (total, product) =>
                    total + product.price * (cartItems[product._id] || 0),
                  0,
                )}
              </p>
            </div>
          </div>

          <div className="pt-4">
            <div className="p-2">Payment</div>
            <div className="p-4">
              <div className="w-20 inline-block">
                <label className="text-sm font-medium text-gray-700 w-2xl">
                  Payment Mode
                </label>
              </div>
              <div className="w-180 inline">
                <select id="paymentMode">
                  <option value="ONLINE">Online</option>
                  <option value="COD">Cash on Delivery</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div name="address" className="p-6">
          <div className="p-2">Address</div>
          <div className="p-4">
            <div className="w-20 inline-block">
              <label className="text-sm font-medium text-gray-700 w-2xl">
                Street
              </label>
            </div>
            <div className="w-180 inline">
              <input
                type="text"
                name="street"
                value={selectAddress.street ?? ""}
                className="w-150 border-2 rounded-2xl p-1"
                onChange={handleAddressChange}
              />
            </div>
          </div>
          <div className="p-4">
            <div className="w-20 inline-block">
              <label className="text-sm font-medium text-gray-700 w-2xl">
                City
              </label>
            </div>
            <div className="w-180 inline">
              <input
                type="text"
                name="city"
                value={selectAddress.city ?? ""}
                className="w-150 border-2 rounded-2xl p-1"
                onChange={handleAddressChange}
              />
            </div>
          </div>
          <div className="p-4">
            <div className="w-20 inline-block">
              <label className="text-sm font-medium text-gray-700 w-2xl">
                State
              </label>
            </div>
            <div className="w-180 inline">
              <input
                type="text"
                name="state"
                value={selectAddress.state ?? ""}
                className="w-150 border-2 rounded-2xl p-1"
                onChange={handleAddressChange}
              />
            </div>
          </div>
          <div className="p-4">
            <div className="w-20 inline-block">
              <label className="text-sm font-medium text-gray-700 w-2xl">
                Zip Code
              </label>
            </div>
            <div className="w-180 inline">
              <input
                type="text"
                name="zipCode"
                value={selectAddress.zipCode ?? ""}
                className="w-150 border-2 rounded-2xl p-1"
                onChange={handleAddressChange}
              />
            </div>
          </div>

          <div className="pt-4">
            <div className="p-2">Existing Address</div>
            <div className="p-4 grid grid-cols-8 gap-6">
              {address.map((adrs) => {
                return (
                  <>
                    <input
                      className="w-10 col-span-1"
                      type="radio"
                      name="selectedAddress"
                      id={adrs._id}
                      checked={selectAddress._id === adrs._id}
                      onChange={() => setSelectAddress(adrs)}
                    />
                    <div className="col-span-7">
                      {adrs.street}, {adrs.city}, {adrs.state}, {adrs.zipCode}
                    </div>
                  </>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="p-4">
        <button
          className="bg-blue-500 text-white py-2 px-4 rounded-md"
          onClick={handlePlaceOrder}
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default Cart;
