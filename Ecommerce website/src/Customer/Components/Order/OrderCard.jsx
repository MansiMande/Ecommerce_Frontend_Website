import React from "react";
import Grid from "@mui/material/Grid";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import { useNavigate } from "react-router-dom";

const OrderCard = () => {
  const navigate=useNavigate();

  return (
    <div onClick={()=>navigate("/account/order/${5}")}
    className="bg-white border rounded-xl shadow-sm hover:shadow-xl transition duration-300 p-5">

      <Grid container alignItems="center" spacing={2}>

        {/* PRODUCT INFO */}
        <Grid item xs={12} md={8}>
          <div className="flex gap-5">

            <img
              className="w-24 h-24 object-cover rounded-lg"
              src="https://img0.junaroad.com/uiproducts/22028943/zoom_0-1754652283.jpg"
              alt="product"
            />

            <div className="space-y-0">
              <p className="font-medium text-gray-900">
                Women printed shoulder strap A-line dress
              </p>

              <p className="text-xs text-gray-500">
                Brand: Rue Collection
              </p>

              <p className="text-xs text-gray-500">
                Size: XL
              </p>

              <p className="text-xs text-gray-500">
                Color: Peach
              </p>

              <p className="text-xs text-gray-500">
                Price: ₹ 719
              </p>
            </div>

          </div>
        </Grid>

        {/* DELIVERY STATUS */}
        <Grid item xs={12} md={4}>
          <div className="flex items-center gap-2 md:justify-end">

            <LocalShippingIcon
              sx={{ fontSize: 20 }}
              className="text-green-600"
            />

            <div>
             { true && <p className="text-sm font-semibold text-green-600">
                On the Way
              </p>}
             { false && <p className="text-sm font-semibold text-green-600">
                Delievered on Mar 15
              </p>}
              <p className="text-xs text-gray-500">
                Arriving by Mar 15
              </p>
            </div>

          </div>
        </Grid>

      </Grid>

    </div>
  );
};

export default OrderCard;