import Footer from "./Customer/Components/Footer/Footer";
import Product from "./Customer/Components/Product/Product";
import ProductDetails from "./Customer/Components/ProductDetails/ProductDetails";
import Cart from "./Customer/Components/Cart/Cart";
import Checkout from "./Customer/Components/Checkout/Checkout";
import Order from "./Customer/Components/Order/Order";
import OrderDetails from "./Customer/Components/Order/OrderDetails";
import CustomerRouters from "./Routers/CustomerRouters";

import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getUser } from "./State/Auth/Action";
import Admin from "./Admin/components/Admin";
import AdminRouters from "./Routers/AdminRouters";

const App = () => {

  // ✅ ADD HERE (INSIDE COMPONENT)
  const dispatch = useDispatch();

  // ✅ AUTO LOGIN AFTER REFRESH
  useEffect(() => {
    const jwt = localStorage.getItem("jwt");

    if (jwt) {
      dispatch(getUser());
    }
  }, [dispatch]);

  // ✅ UI RENDER
  return (
    <div className="">
      

      <Routes>
        <Route path="/*" element={<CustomerRouters />} />
        <Route path='/admin/*' element={<AdminRouters/>}></Route>
      </Routes>

    
    </div>
  );
};

export default App;