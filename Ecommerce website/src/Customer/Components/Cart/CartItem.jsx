import React from "react";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch } from "react-redux";
import { removeCartItem, updateCartItem } from "../../../State/Cart/CartAction";

const CartItem = ({ item }) => {
    const dispatch = useDispatch();

     if (!item || !item.product) return null;

    const handleUpdateCartItem = (num) => {
        const data = {
            data: { quantity: item.quantity + num },
            cartItemId: item.id   // ✅ FIX
        };
        dispatch(updateCartItem(data))
    }

    const handleRemoveCartItem = () => {
        dispatch(removeCartItem(item.id))
    }
    return (
        <div className="bg-white border rounded-md p-3 hover:shadow-md transition">

            <div className="flex gap-3">

                {/* Product Image */}

                <div className="w-20 h-20 lg:w-24 lg:h-24 border rounded overflow-hidden">
                    <img
                        className="w-full h-full object-cover hover:scale-105 transition"
                        src={item.product.imageUrl}
                        alt="product"
                    />
                </div>

                {/* Product Info */}

                <div className="flex flex-col flex-1 gap-2 min-h-[120px]">

                    <div>
                       <p className="text-sm font-medium text-gray-800 leading-tight line-clamp-2">
                            {item.product.title}
                        </p>

                        <p className="text-[11px] text-gray-500 mt-1">
                            Size: {item.size} | Color: {item.product.color}

                        </p>

                        <p className="text-[11px] text-gray-400">
                            Seller: {item.product.brand}
                        </p>
                    </div>

                    {/* Price */}

                    <div className="flex items-center gap-2 mt-1">

                        <p className="text-base font-semibold text-gray-900">
                            ₹{item.product.discountedPrice}
                        </p>

                        <p className="text-xs line-through text-gray-400">
                            ₹{item.product.price}
                        </p>

                        <p className="text-xs text-green-600 font-semibold">
                            {item.product.discountPercent}% off
                        </p>

                    </div>

                    {/* Quantity + Actions */}

                    <div className="flex items-center gap-4 mt-1">

                        <div className="flex items-center border rounded">

                            <button
                                className="px-2 text-sm hover:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                                onClick={() => handleUpdateCartItem(-1)}
                                disabled={item.quantity <= 1}
                            >
                                -
                            </button>

                            <span className="px-2 text-xs w-6 text-center inline-block">
                                {item.quantity}
                            </span>

                            <button
                                className="px-2 text-sm hover:bg-gray-100"
                                onClick={() => handleUpdateCartItem(+1)}
                            >
                                +
                            </button>

                        </div>



                        {/* Remove */}

                        <button onClick={handleRemoveCartItem} className="flex items-center gap-1 text-[11px] font-semibold text-gray-600 hover:text-red-600 transition duration-200"
                        >

                            <CloseIcon className="text-[1px] hover:scale-110 transition" />

                            Remove

                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default CartItem;