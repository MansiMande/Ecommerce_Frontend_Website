import React from "react";
import "./ProductCard.css";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const navigate=useNavigate();

  return (

    <div onClick={() =>  navigate(`/product/${product.id || product._id || product.productId}`)} className="productCard group w-[14rem] m-3 cursor-pointer bg-white rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg">

      {/* Image */}
      <div className="h-[13rem] overflow-hidden">
        <img
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
          src={product.imageUrl}
          alt={product.title}
        />
      </div>

      {/* Text Section */}
      <div
        className="
          textPart
          px-3 py-2
          leading-tight
          transition-all duration-300 ease-out
          group-hover:-translate-y-1
        "
      >

        {/* Brand */}
        <p className="text-xs font-semibold text-gray-600">
          {product.brand}
        </p>

        {/* Title */}
        <p className="text-sm text-gray-800 line-clamp-2">
          {product.title}
        </p>

        {/* Price Section */}
        <div className="flex items-center gap-2 mt-1 text-sm">

          <p className="font-semibold">
            ₹{product.discountedPrice?.toLocaleString("en-IN")}
          </p>

          <p className="line-through text-gray-400 text-xs">
            ₹{product.price?.toLocaleString("en-IN")}
          </p>

          <p className="text-green-600 font-semibold text-xs">
            {product.discountPersent}% off
          </p>

        </div>

      </div>
    </div>
  );
};

export default ProductCard;