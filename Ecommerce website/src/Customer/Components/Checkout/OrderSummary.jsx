import React, { useEffect } from 'react'
import AddressCard from '../AddressCard/AddressCard'
import CartItem from "../Cart/CartItem";
import PriceDetail from "../Cart/PriceDetail";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { getOrderById } from '../../../State/Order/OrderAction';
import { useLocation } from 'react-router-dom';
import { getCart } from "../../../State/Cart/CartAction";

const OrderSummary = () => {

  const dispatch = useDispatch();
  const { order } = useSelector(state => state.order)
  const location = useLocation()
  const searchParams = new URLSearchParams(location.search)
  const orderId = searchParams.get("order_id")

  useEffect(() => {
    if (orderId) {
      dispatch(getOrderById(orderId));
    }

    dispatch(getCart()); 

  }, [dispatch, orderId]);

  const cart = useSelector(state => state.cart);
  return (
    <div>
      <div className='p-5 shadow-lg rounded-s-md border'>
        <AddressCard />
      </div>

      <div className="bg-gray-100 min-h-screen py-10">

        {/* Page container */}
        <div className="max-w-6xl mx-auto px-6">

          {/* Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-12">

            {/* Cart Items */}
            <div className="flex flex-col gap-4">
              {cart.cart?.cartItems?.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            {/* Price Detail */}
            <div className="lg:sticky lg:top-24 h-fit">
              <PriceDetail orderId={orderId}  />
            </div>

           


          </div>

        </div>

      </div>

    </div>
  )
}

export default OrderSummary
