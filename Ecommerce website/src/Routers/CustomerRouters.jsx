import { Routes, Route } from "react-router-dom";

import HomePage from "../Customer/Pages/HomePage/Homepage";

import Navigation from "../Customer/Components/Navigation/Navigation";
import Footer from "../Customer/Components/Footer/Footer";

import Product from "../Customer/Components/Product/Product";
import ProductDetails from "../Customer/Components/ProductDetails/ProductDetails";
import Cart from "../Customer/Components/Cart/Cart";
import Checkout from "../Customer/Components/Checkout/Checkout";
import Order from "../Customer/Components/Order/Order";
import OrderDetails from "../Customer/Components/Order/OrderDetails";
import PaymentSuccess from "../Customer/Components/Payment/PaymentSuccess";

const CustomerRouters = () => {
  return (
    // ✅ MAIN LAYOUT
    <div className="min-h-screen flex flex-col">

      {/* Navigation */}
      <Navigation />

      {/* Page Content */}
      <main className="flex-grow">
        <Routes>
          <Route path="/login" element={<HomePage />} />
          <Route path="/register" element={<HomePage />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/cart" element={<Cart />} />
       
          <Route path="/products" element={<Product />} />
          <Route path="/product/:productId" element={<ProductDetails />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/account/order" element={<Order />} />
          <Route path="/account/order/:orderId" element={<OrderDetails />} />
          <Route path="/payment-success/:orderId" element={<PaymentSuccess />} />



          <Route path="/:levelOne/:levelTwo/:levelThree" element={<Product />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
};

export default CustomerRouters;

