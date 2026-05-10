'use client'

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Rating from "@mui/material/Rating";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import LinearProgress from "@mui/material/LinearProgress";
import ProductReviewCard from "./ProductReviewCard";
import { useDispatch } from "react-redux";
import { addItemToCart } from "../../../State/Cart/CartAction";

// Import all products
import { mens_kurta } from "../../Data/MensKurta";
import { Jackets } from "../../Data/Men/Jackets";
import { T_Shirts } from "../../Data/Men/T_Shirts";
import { Dresses } from "../../Data/Women/Dresses";
import { GownsAndCholi } from "../../Data/Women/GownsAndCholi";
import { Jeans } from "../../Data/Women/Jeans";
import { Sarees } from "../../Data/Women/Sarees";
import { Tops } from "../../Data/Women/Tops";
import { BoysClothes } from "../../Data/Children/BoysClothes";
import { GirlsClothes } from "../../Data/Children/GirlsClothes";
import { Gadgets } from "../../Data/Gadgets/Gadgets";

// Similar products reference (women)
import { women } from "../../Data/Women";

/* ================= STATIC PRODUCT FALLBACK ================= */
const staticProduct = {
  name: "Universal Outfit",
  price: 199,
  imageUrl:
    "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSDxMrQu2x5Lxd_EJz6OsU_cBlZSOqE7H4jIIiL2QM3T5grfIKc6gL66eFmtoYaHzNurOAH5kLaPYzWg5kViEX9MH9C2bUKbQ",
  sizes: ["S", "M", "L"],
  description: "Casual Puff Sleeves Solid Women White Top",
  discountedPrice: 199,
  discountPersent: 5,
};

/* ================= COMBINED PRODUCTS ================= */
const allProducts = [
  ...mens_kurta,
  ...Jackets,
  ...T_Shirts,
  ...Dresses,
  ...GownsAndCholi,
  ...Jeans,
  ...Sarees,
  ...Tops,
  ...BoysClothes,
  ...GirlsClothes,
  ...Gadgets
].map((item, index) => ({
  ...item,
  id: item.id ?? index + 1
}));

/* ================= COMPONENT ================= */
export default function ProductDetail() {
  const params = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [currentProduct, setCurrentProduct] = useState(staticProduct);
  const [selectedImage, setSelectedImage] = useState(staticProduct.imageUrl);
  const [selectedSize, setSelectedSize] = useState(null);

  /* ================= GET PRODUCT BY ID ================= */
  useEffect(() => {
    if (params.productId) {
      const product = allProducts.find(
        (item) => String(item.id) === String(params.productId)
      );
      if (product) {
        setCurrentProduct(product);
        setSelectedImage(product.imageUrl);
      } else {
        setCurrentProduct(staticProduct);
        setSelectedImage(staticProduct.imageUrl);
      }
    }
  }, [params.productId]);

 const handleAddToCart = async () => {

  if (!selectedSize) {
    alert("Please select a size");
    return;
  }

  const productId = parseInt(currentProduct?.id, 10);

  if (!productId || isNaN(productId)) {
    console.error("Invalid productId:", currentProduct);
    alert("Unable to add product");
    return;
  }

  const reqData = {
    productId: productId,
    size: String(selectedSize),
    quantity: 1
  };

  console.log("Sending cart payload:", reqData);

  try {
    // ✅ wait for redux action to finish
    await dispatch(addItemToCart(reqData));

    // ✅ FIX: open cart page after success
    navigate("/cart");

  } catch (error) {
    console.error("Add to cart failed", error);
  }
};
  return (
    <div className="bg-white lg:px-20">
      <div className="max-w-5xl mx-auto px-4 py-6">

        {/* PRODUCT SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* IMAGE SECTION */}
          <div className="flex gap-3">

            <div className="flex flex-col gap-2">
              <img
                src={currentProduct.imageUrl}
                onClick={() => setSelectedImage(currentProduct.imageUrl)}
                className="w-14 h-14 object-cover rounded cursor-pointer border border-black"
              />
            </div>

            <div className="flex-1 border rounded-md bg-gray-50 h-[350px] flex items-center justify-center overflow-hidden">
              <img
                src={selectedImage}
                className="max-h-full object-contain transition hover:scale-110 cursor-zoom-in"
              />
            </div>

          </div>

          {/* PRODUCT INFO */}
          <div className="space-y-4 p-4 bg-white rounded-xl shadow-sm">

            {/* BRAND */}
            {currentProduct.brand && (
              <p className="text-sm text-red-600 font-semibold uppercase tracking-wide">
                {currentProduct.brand}
              </p>
            )}

            {/* TITLE */}
            <p className="text-base font-semibold text-gray-800">
              {currentProduct.title || currentProduct.name}
            </p>

            {/* DESCRIPTION */}
            <p className="text-xs text-gray-500 mt-1">
              {currentProduct.description || staticProduct.description}
            </p>

            {/* PRICE */}
            <div className="flex items-center gap-3 mt-2">
              <p className="text-lg font-bold text-gray-900">
                ₹{currentProduct.discountedPrice || currentProduct.price}
              </p>

              <p className="line-through text-xs text-gray-400">
                ₹{currentProduct.price}
              </p>

              <p className="text-green-600 text-xs font-semibold">
                {currentProduct.discountPersent || 5}% off
              </p>
            </div>

            {/* RATING */}
            <div className="flex items-center gap-2">
              <Rating value={4} precision={0.5} readOnly size="small" />
              <span className="text-xs text-gray-500">54890 Ratings</span>
            </div>

            {/* SIZE SELECTION */}
            <div className="mt-3">
              <h3 className="text-xs font-medium text-gray-700 mb-1">Size</h3>
              <div className="grid grid-cols-5 gap-2">
                {(currentProduct.sizes || staticProduct.sizes).map((size, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedSize(size)}
                    className={`border rounded py-1 text-xs transition
            ${selectedSize === size
                        ? "bg-black text-white border-black"
                        : "hover:border-black"
                      }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* ADD TO CART BUTTON */}

            <button
              onClick={handleAddToCart}
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded text-sm hover:bg-blue-700 transition"
            >
              Add to Cart
            </button>

          </div>
        </div>

        {/* PRODUCT RATINGS */}
        <section className="mt-10">
          <h1 className="font-semibold text-base pb-3">
            Customer Ratings and Reviews
          </h1>

          <div className="border rounded-md p-4">
            <Grid container spacing={3}>

              {/* LEFT RATING GRAPH */}
              <Grid size={{ xs: 12, md: 4 }}>
                <div className="flex items-center gap-2 pb-2">
                  <Rating value={4} readOnly size="small" />
                  <p className="text-xs text-gray-500">5890 Ratings</p>
                </div>

                {[
                  { label: "Excellent", value: 80, color: "#22c55e" },
                  { label: "Good", value: 60, color: "#86efac" },
                  { label: "OK-OK", value: 40, color: "#facc15" },
                  { label: "Bad", value: 20, color: "#fb923c" },
                  { label: "Very Bad", value: 10, color: "#ef4444" },
                ].map((item, index) => (
                  <Box key={index} className="flex items-center gap-2 mt-2">
                    <p className="text-xs w-16">{item.label}</p>
                    <LinearProgress
                      variant="determinate"
                      value={item.value}
                      sx={{
                        width: "100%",
                        height: 6,
                        borderRadius: 5,
                        backgroundColor: "#e5e7eb",
                        "& .MuiLinearProgress-bar": { backgroundColor: item.color },
                      }}
                    />
                  </Box>
                ))}
              </Grid>

              {/* REVIEWS */}
              <Grid size={{ xs: 12, md: 8 }}>
                <h2 className="font-semibold text-sm pb-3"></h2>
                <div className="space-y-3">
                  {[1, 2, 3].map((item, index) => (
                    <ProductReviewCard key={index} />
                  ))}
                </div>
              </Grid>

            </Grid>
          </div>
        </section>

        {/* Similar Products */}
        <section className="pt-8 px-4">
          <h2 className="font-semibold text-base pb-3">Similar Products</h2>

          <div className="flex flex-wrap justify-center gap-6">
            {women.slice(0, 8).map((item, index) => (
              <div
                key={index}
                className="w-44 bg-white border rounded-lg overflow-hidden
                  transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-48 object-cover
                      transition-transform duration-300 hover:scale-110"
                  />
                </div>
                <div className="p-2 space-y-1">
                  <p className="text-xs font-medium truncate">{item.brand}</p>
                  <p className="text-[11px] text-gray-500 truncate">{item.title}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold">₹{item.discountedPrice}</p>
                    <p className="text-[10px] line-through text-gray-400">₹{item.price}</p>
                  </div>
                  <p className="text-[10px] text-green-600 font-semibold">{item.discountPersent}% off</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}