import React from "react";
import Grid from "@mui/material/Grid";
import OrderCard from "./OrderCard";

const Order = () => {

    const orderStatus = [
        { label: "On the Way", value: "on_the_way" },
        { label: "Delivered", value: "delivered" },
        { label: "Cancelled", value: "cancelled" },
        { label: "Returned", value: "returned" },
    ];

    return (
        <div className="bg-gray-50 min-h-screen px-4 lg:px-18 py-8">

            <Grid container spacing={4}>

                {/* ================= FILTER SIDEBAR ================= */}
                <Grid item xs={12} md={3}>
                    <div className="bg-white rounded-xl shadow-sm border p-6 sticky top-24">

                        <h1 className="text-lg font-semibold border-b pb-3">
                            Filters
                        </h1>

                        <div className="mt-6">
                            <h2 className="text-sm font-semibold text-gray-800 mb-4">
                                ORDER STATUS
                            </h2>

                            <div className="space-y-3">
                                {orderStatus.map((option) => (
                                    <label
                                        key={option.value}
                                        htmlFor={option.value}
                                        className="flex items-center gap-3 cursor-pointer group"
                                    >
                                        <input
                                            id={option.value}
                                            type="checkbox"
                                            value={option.value}
                                            className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                        />

                                        <span className="text-sm text-gray-700 group-hover:text-black">
                                            {option.label}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>

                    </div>
                </Grid>

                {/* ================= ORDER LIST ================= */}
                <Grid item xs={12} md={9}>
                    <div className="space-y-5">
                        {[1, 1, 1, 1, 1, 1].map((item) => <OrderCard />)}



                    </div>
                </Grid>

            </Grid>
        </div>
    );
};

export default Order;