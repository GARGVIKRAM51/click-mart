import React from "react";
import { Search, CircleUserRound, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Topbar = () => {
  const navigate = useNavigate();
  const [displayBox, setDisplayBox] = React.useState(false);
  return (
    <div>
      <div className="flex justify-between py-2 items-center gap-8">
        <div className="border-1 w-full rounded-2xl px-4 py-2">
          <div className="flex gap-2 ">
            <Search className="text-gray-500" />
            <input
              type="text"
              placeholder="Global Search..."
              className="outline-none"
            />
          </div>
        </div>

      <ShoppingCart size={28} />
        <div>
          <CircleUserRound
            onClick={() =>
              displayBox ? setDisplayBox(false) : setDisplayBox(true)
            }
          />
        </div>
      </div>
        
      <div
        className="flex flex-col absolute right-4 top-12 bg-white shadow-md rounded-lg p-4 gap-2 w-40 z-50"
        style={{ display: displayBox ? "block" : "none" }}
      >
        <Link to="/profile" className="flex gap-2 items-center">
          <div>Profile</div>
        </Link>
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
