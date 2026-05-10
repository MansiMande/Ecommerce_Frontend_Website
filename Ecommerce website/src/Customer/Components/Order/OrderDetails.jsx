import AddressCard from "../AddressCard/AddressCard";
import OrderTracker from "./OrderTracker";
import { Grid } from "@mui/material";
import StarBorderIcon from "@mui/icons-material/StarBorder";

const OrderDetails = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-10">

      {/* PAGE CONTAINER */}
      <div className="max-w-6xl mx-auto px-5 space-y-8">

        {/* DELIVERY ADDRESS */}
        <div className="bg-white rounded-2xl border shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Delivery Address
          </h2>

          <AddressCard />
        </div>

        {/* ORDER STATUS */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Order Status
          </h2>

          <OrderTracker activeStep={3} />
        </div>

        {/* PRODUCT LIST */}
        <Grid container spacing={3}>
          {[1, 1, 1, 1, 1].map((item, index) => (
            <Grid
              key={index}
              item
              xs={12}
              className="bg-white rounded-2xl border shadow-sm p-6 hover:shadow-md transition"
            >
              <div className="flex items-center justify-between flex-wrap gap-6">

                {/* LEFT SIDE */}
                <div className="flex items-center gap-5">
                  <img
                    className="w-24 h-24 rounded-lg object-cover"
                    src="https://img0.junaroad.com/uiproducts/22028943/zoom_0-1754652283.jpg"
                    alt="product"
                  />

                  <div className="space-y-1">
                    <h3 className="font-semibold text-gray-800">
                      Women printed shoulder strap A-line dress
                    </h3>

                    <p className="text-sm text-gray-500">
                      Color: Peach • Size: XL
                    </p>

                    <p className="text-sm text-gray-500">
                      Brand: Rue Collection
                    </p>

                    <p className="font-semibold text-gray-900">
                      ₹719
                    </p>
                  </div>
                </div>

                {/* RIGHT SIDE */}
                <div
                  className="
    flex items-center gap-2
    px-5 py-2.5
    rounded-full
    border border-purple-200
    bg-purple-50
    text-purple-700
    font-medium text-sm
    cursor-pointer
    transition-all duration-300
    hover:bg-purple-600
    hover:text-white
    hover:shadow-lg
    hover:scale-105
  "
                >
                  <StarBorderIcon sx={{ fontSize: 20 }} />
                  <span>Rate & Review</span>
                </div>

              </div>
            </Grid>
          ))}
        </Grid>

      </div>
    </div>
  );
};

export default OrderDetails;