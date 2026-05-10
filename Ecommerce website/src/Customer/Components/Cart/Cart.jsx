import React, { useEffect } from "react";
import CartItem from "./CartItem";
import PriceDetail from "./PriceDetail";
import { useDispatch, useSelector } from "react-redux";
import { getCart } from "../../../State/Cart/CartAction";

const Cart = () => {

  const dispatch = useDispatch();
  const { cart } = useSelector(store => store);

  useEffect(() => {
    dispatch(getCart());
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen py-10">

      {/* Page container */}
      <div className="max-w-6xl mx-auto px-6">

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-12">

          {/* ✅ Cart Items */}
          <div className="flex flex-col gap-4">
            {cart.cart?.cartItems?.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          {/* Price Detail */}
          <div className="lg:sticky lg:top-24 h-fit">
            <PriceDetail />
          </div>

        </div>

      </div>

    </div>
  );
};

export default Cart;