import React from "react";
import { useNavigate } from "react-router-dom";
import Cart from "./Cart";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { createPayment } from "../../../State/Payment/PaymentAction";

const PriceDetail = ({ orderId }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cart = useSelector(store => store.cart);
  const jwt = localStorage.getItem("jwt");

  const handleCheckout = () => {

    // ✅ If orderId exists → we are on Order Summary page → go to PAYMENT
    if (orderId) {
      dispatch(createPayment(orderId, jwt));
    } 
    
    // ✅ Else → normal cart flow
    else {
      navigate("/checkout?step=2");
    }
  };

  return (
    <div className="bg-white border rounded-md shadow-sm p-4 w-full max-w-sm">


      {/* Header */}
      <h2 className="text-sm font-semibold text-gray-700 border-b pb-2">
        Price Details
      </h2>

      {/* Price Rows */}
      <div className="space-y-2 mt-3 text-xs">

        <div className="flex justify-between">
          <p className="text-gray-600">Price</p>
          <p className="font-medium">₹{cart.cart?.totalPrice}</p>
        </div>

        <div className="flex justify-between text-green-600">
          <p>Discount</p>
          <p>- ₹{cart.cart?.discount}</p>
        </div>

        <div className="flex justify-between">
          <p className="text-gray-600">Delivery Charges</p>
          <p className="text-green-600 font-medium">Free</p>
        </div>

        {/* Total */}
        <div className="border-t pt-2 flex justify-between font-semibold text-sm">
          <p>Total Amount</p>
          <p className="text-green-600">₹{cart.cart?.totalDiscountedPrice}</p>
        </div>

      </div>

      {/* Checkout Button */}
      <button onClick={handleCheckout} className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white text-sm py-2 rounded-md font-medium">
        CHECK OUT
      </button>

    </div>
  );
};

export default PriceDetail;