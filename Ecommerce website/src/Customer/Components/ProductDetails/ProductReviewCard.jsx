import Avatar from "@mui/material/Avatar";
import Rating from "@mui/material/Rating";
import Grid from "@mui/material/Grid";
import React from "react";

const ProductReviewCard = () => {
  return (
    <div className="border rounded-md p-3 bg-white shadow-sm">

      <Grid container spacing={2}>

        {/* Avatar */}
        <Grid item>
          <Avatar
            sx={{
              width: 32,
              height: 32,
              bgcolor: "#9155fd",
              fontSize: "14px",
            }}
          >
            R
          </Avatar>
        </Grid>

        {/* Review Content */}
        <Grid item xs>
          <div className="flex flex-col space-y-1">

            {/* Name */}
            <p className="text-sm font-semibold text-gray-800">
              Riya
            </p>

            {/* Date */}
            <p className="text-xs text-gray-500">
              April 5, 2023
            </p>

            {/* Rating */}
            <Rating
              value={4.5}
              precision={0.5}
              readOnly
              sx={{ fontSize: 16 }}
            />

            {/* Review */}
            <p className="text-sm text-gray-600">
              Product is good. I like it.
            </p>

          </div>
        </Grid>

      </Grid>

    </div>
  );
};

export default ProductReviewCard;