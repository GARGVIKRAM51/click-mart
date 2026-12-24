import React from "react";
import { Search, CircleUserRound, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useEffect, useState} from "react";
import axios from "axios";
import { SERVER_URL } from '../../config/config';
import { useGlobalContext } from '../context/GlobalContext';

const Topbar = () => {
  const navigate = useNavigate();
  const [displayBox, setDisplayBox] = useState(false);
  const { cartItems, setCartItems } = useGlobalContext();
  const token = localStorage.getItem("token");
  const fetchCart = async () => {
          try {
              const res = await axios.get(`${SERVER_URL}/customer/get-cart`, {
                  headers: {
                      Authorization: `Bearer ${token} `
                  }
              })
              console.log(res);
              const cartData = res.data.data;
              const quantitiesMap = {};
              cartData.forEach((item) => {
                  quantitiesMap[item.product_id] = item.quantity;
              });
              setCartItems(quantitiesMap);
          } catch (error) {
              console.log(error.response);
          }
      }
      useEffect(() => {
          fetchCart()
      }, [token])

  const productSearch = async (e) => {
    if (e.key === 'Enter') {
    try{
      navigate("/products")
    }catch (error) {
      console.log(error.response)
    }
  }
  }
      
  return (
    <div>
      <div className="flex justify-between py-2 items-center gap-8">
        <div className="border w-full rounded-2xl px-4 py-2">
          <div className="flex gap-2 ">
            <Search className="text-gray-500" />
            <input
              type="text"
              name = "searchProduct"
              placeholder="Product Search..."
              className="outline-none"
              onKeyDown={productSearch}
            />
          </div>
        </div>

    <span className="flex gap-2 items-center cursor-pointer relative" onClick={() => navigate("/cart")}>
      <ShoppingCart size={28} />
      <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-orange-500 text-white text-xs font-bold">{Object.keys(cartItems).length}</span>
      </span>
         <CircleUserRound
            onClick={() =>
              displayBox ? setDisplayBox(false) : setDisplayBox(true)
            }
          />
      </div>
        
      <div
        className="flex flex-col absolute right-4 top-12 bg-white shadow-md rounded-lg p-4 gap-2 w-40 z-50"
        style={{ display: displayBox ? "block" : "none" }}
      >
        <Link to="/profile" className="flex gap-2 items-center">
          <div>Profile</div>
        </Link>
        <div onClick={() => navigate("/orders")}>My Orders</div>
        <div
          onClick={() => {
            localStorage.removeItem("token");
            navigate("/login");
          }}
        >
          Logout
        </div>
      </div>
    </div>
  );
};

export default Topbar;
