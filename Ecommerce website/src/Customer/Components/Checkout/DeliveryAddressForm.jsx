import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import React, { useEffect } from "react";
import AddressCard from "../AddressCard/AddressCard";
import TextField from "@mui/material/TextField";
import { useDispatch } from "react-redux";
import { createOrder } from "../../../State/Order/OrderAction";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const DeliveryAddressForm = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate()
   const { order } = useSelector(state => state.order); // correct slice
const { user } = useSelector(state => state.auth);   // get logged-in user

    useEffect(() => {
        if (user?.id) {
            const savedAddress = JSON.parse(localStorage.getItem(`address_${user.id}`) || "null");

            if (savedAddress) {
                console.log("Loaded saved address:", savedAddress);
            }
        }
    }, [user]);

    const handleDeliverHere = () => {

        const savedAddress = user?.id
            ? JSON.parse(localStorage.getItem(`address_${user.id}`) || "null")
            : null;

        const finalAddress =
            savedAddress ||
            (order?.shippingAddress && Object.keys(order.shippingAddress).length > 0
                ? order.shippingAddress
                : null);

        if (!finalAddress) {
            alert("Please add address first");
            return;
        }

        const orderData = { address: finalAddress, navigate };
        dispatch(createOrder(orderData));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const data = new FormData(e.currentTarget);

        const address = {
            firstName: data.get("firstName"),
            lastName: data.get("lastName"),
            streetAddress: data.get("address"),
            city: data.get("city"),
            state: data.get("state"),
            zipCode: data.get("zip"),
            mobile: data.get("phoneNumber")
        };

        if (user?.id) {
            localStorage.setItem(`address_${user.id}`, JSON.stringify(address));
        }

        const orderData = { address, navigate }
        dispatch(createOrder(orderData))

        console.log("Address Details:", address);
    };

    return (
        <div>

            {/* Main Container (Grid container → flex) */}
            <div className="flex flex-col md:flex-row gap-4">

                {/* Address card (Grid item xs=12 md=5) */}
                <div className="w-full md:w-[40%] border rounded-md shadow-md h-[30.5rem] overflow-y-scroll">

                    <div className="p-5 py-7 border-b cursor-pointer">
                        <AddressCard />
                    </div>

                    <button
                        type="submit"
                        onClick={handleDeliverHere}
                        className="bg-purple-600 text-white px-4 py-2 rounded text-xl hover:bg-purple-700 transition m-4"
                    >
                        Deliver Here
                    </button>

                </div>

                {/* Address Form (Grid item xs=12 lg=7) */}
                <div className="w-full md:w-[60%]">

                    <Box className="border rounded-md shadow-md p-5 h-[30.5rem]">

                        <form onSubmit={handleSubmit}>

                            {/* Form Grid → div flex wrap */}
                            <div className="flex flex-wrap gap-4">

                                {/* First Name */}
                                <div className="w-full sm:w-[48%]">
                                    <TextField
                                        required
                                        id="firstName"
                                        name="firstName"
                                        label="First Name"
                                        fullWidth
                                    />
                                </div>

                                {/* Last Name */}
                                <div className="w-full sm:w-[48%]">
                                    <TextField
                                        required
                                        id="lastName"
                                        name="lastName"
                                        label="Last Name"
                                        fullWidth
                                    />
                                </div>

                                {/* Address */}
                                <div className="w-full sm:w-[48%]">
                                    <TextField
                                        required
                                        id="address"
                                        name="address"
                                        label="Address"
                                        multiline
                                        rows={4}
                                        fullWidth
                                    />
                                </div>

                                {/* City */}
                                <div className="w-full sm:w-[48%]">
                                    <TextField
                                        required
                                        id="city"
                                        name="city"
                                        label="City"
                                        fullWidth
                                    />
                                </div>

                                {/* State */}
                                <div className="w-full sm:w-[48%]">
                                    <TextField
                                        required
                                        id="state"
                                        name="state"
                                        label="State/Province/Region"
                                        fullWidth
                                    />
                                </div>

                                {/* Zip */}
                                <div className="w-full sm:w-[48%]">
                                    <TextField
                                        required
                                        id="zip"
                                        name="zip"
                                        label="Zip/Postal Code"
                                        fullWidth
                                    />
                                </div>

                                {/* Phone */}
                                <div className="w-full sm:w-[48%]">
                                    <TextField
                                        required
                                        id="phoneNumber"
                                        name="phoneNumber"
                                        label="Phone Number"
                                        fullWidth
                                    />
                                </div>

                                {/* Button */}
                                <div className="w-full">
                                    <button
                                        type="submit"
                                        className="bg-purple-600 text-white px-4 py-2 rounded text-xl hover:bg-purple-700 transition"
                                    >
                                        Deliver Here
                                    </button>
                                </div>

                            </div>

                        </form>

                    </Box>

                </div>

            </div>

        </div>
    );
};

export default DeliveryAddressForm;