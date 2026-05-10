import * as React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useLocation, useNavigate } from "react-router-dom";
import DeliveryAddressForm from "./DeliveryAddressForm";
import OrderSummary from "./OrderSummary";

/* Checkout Steps */

const steps = [
    "Login",
    "Delivery Address",
    "Order Summary",
    "Payment",
];

export default function Checkout() {

    const location = useLocation();
    const navigate = useNavigate();

    const querySearch = new URLSearchParams(location.search);

    // URL step (1,2,3,4)
    const step = Number(querySearch.get("step")) || 1;

    // Convert to Stepper index (0,1,2,3)
    const [activeStep, setActiveStep] = React.useState(step - 1);

    React.useEffect(() => {
        setActiveStep(step - 1);
    }, [step]);

    /* NEXT BUTTON */

    const handleNext = () => {

        const nextStep = step + 1;

        if (nextStep <= steps.length) {
            navigate(`/?step=${nextStep}`);
        }

    };

    /* BACK BUTTON */

    const handleBack = () => {

        const prevStep = step - 1;

        if (prevStep >= 1) {
            navigate(`/?step=${prevStep}`);
        }

    };

    const handleReset = () => {
        navigate("/?step=1");
    };

    return (

        <Box sx={{ width: "100%", p: 4 }}>

            {/* STEP CHECKOUT BAR */}

            <Stepper activeStep={activeStep} alternativeLabel>

                {steps.map((label) => (

                    <Step key={label}>
                        <StepLabel>{label}</StepLabel>
                    </Step>

                ))}

            </Stepper>

            <div className="mt-10">
                {step == 2 ? <DeliveryAddressForm /> : <OrderSummary />}
            </div>





        </Box>
    );
}
