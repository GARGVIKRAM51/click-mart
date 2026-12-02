import React from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";

const Products = () => {
  return (
    <>
      <div>
        <div className=" h-screen overflow-y-auto">
          <ProductCard />
        </div>
      </div>
    </>
  );
};

export default Products;
