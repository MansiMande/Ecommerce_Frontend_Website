import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { Alert, AlertTitle, Box, Grid } from "@mui/material";
import OrderTracker from '../Order/OrderTracker';
import { getOrderById } from '../../../State/Order/OrderAction';
import { updatePayment } from '../../../State/Payment/PaymentAction';
import AddressCard from "../AddressCard/AddressCard";

const PaymentSuccess = () => {
    const [paymentId, setPaymentId] = useState()
    const [referenceId, setReferenceId] = useState();
    const [paymentStatus, setPaymentStatus] = useState()
    const { orderId } = useParams();
    const dispatch = useDispatch();
    const { order } = useSelector(store => store.order)

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        setPaymentId(urlParams.get("razorpay_payment_id"));
        setReferenceId(urlParams.get("razorpay_payment_link_reference_id"));
        setPaymentStatus(urlParams.get("razorpay_payment_link_status"));
    }, []);

    useEffect(() => {
    const handlePaymentUpdate = async () => {
        if (paymentId && paymentStatus === "paid") {
            const jwt = localStorage.getItem("jwt");
            const data = { orderId, paymentId, jwt };

            try {
                // ✅ wait for payment update to finish
                await dispatch(updatePayment(data));

                // ✅ then fetch updated order
                await dispatch(getOrderById(orderId));

            } catch (err) {
                console.error("Payment update failed", err);
            }
        }
    };

    handlePaymentUpdate();
}, [orderId, paymentId, paymentStatus]);
    return (
        <div className="bg-gray-100 min-h-screen px-4 lg:px-20 py-10">

            {/* ✅ SUCCESS MESSAGE */}
            <div className="flex justify-center mb-8">
                <Alert
                    variant="filled"
                    severity="success"
                    sx={{ borderRadius: "8px", px: 3, py: 1 }}
                >
                    <AlertTitle>Payment Successful 🎉</AlertTitle>
                    Your order has been placed successfully!
                </Alert>
            </div>

            {/* ✅ ORDER TRACKER */}
            <Box className="mb-8 flex justify-center">
                <div className="w-full max-w-4xl">
                    <OrderTracker activeStep={1} />
                </div>
            </Box>

            {/* ✅ ORDER ITEMS */}
            <Grid container spacing={3}>
                {order?.orderItems?.map((item) => (
                    <Grid
                        key={item.id}
                        item
                        xs={12}
                        lg={12}   // ✅ full width for horizontal layout
                    >
                        <div className="flex items-center justify-between bg-white rounded-lg shadow-sm border px-6 py-4 h-[140px]">

                            {/* LEFT - PRODUCT */}
                            <div className="flex items-center gap-5 w-1/2">

                                <img
                                    className="w-[80px] h-[80px] object-cover rounded-md border"
                                    src={item.product?.imageUrl}
                                    alt=""
                                />

                                <div className="space-y-1 text-sm">
                                    <p className="font-semibold text-gray-800">
                                        {item.product?.title}
                                    </p>

                                    <p className="text-gray-500 text-xs">
                                        Brand: {item.product?.brand}
                                    </p>

                                    <p className="text-gray-500 text-xs">
                                        Color: {item.color} | Size: {item.size}
                                    </p>
                                </div>
                            </div>

                            {/* MIDDLE - PRICE */}
                            <div className="w-1/6 text-center">
                                <p className="text-lg font-bold text-green-600">
                                    ₹ {item.product.discountedPrice}
                                </p>
                            </div>

                            {/* RIGHT - ADDRESS */}
                            <div className="w-1/3">
                                <div className="bg-gray-50 p-3 rounded-md border h-full text-xs">
                                    <AddressCard address={order?.shippingAddress} />
                                </div>
                            </div>

                        </div>
                    </Grid>
                ))}
            </Grid>

        </div>
    );
};

export default PaymentSuccess;