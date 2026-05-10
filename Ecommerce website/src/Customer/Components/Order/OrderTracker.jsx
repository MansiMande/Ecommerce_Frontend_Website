import React from "react";
import { Stepper, Step, StepLabel } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const steps = [
  "Placed",
  "Order Confirmed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

const OrderTracker = ({ activeStep }) => {
  return (
    <div className="w-full bg-white p-6 rounded-xl shadow-sm border ${className}">

      <Stepper
        activeStep={activeStep}
        alternativeLabel
        sx={{
          "& .MuiStepConnector-line": {
            borderColor: "#e5e7eb",
            borderTopWidth: 2,
          },
          "& .Mui-active .MuiStepIcon-root": {
            color: "#9155FD",
          },
          "& .Mui-completed .MuiStepIcon-root": {
            color: "#22c55e",
          },
        }}
      >
        {steps.map((label, index) => (
          <Step key={index}>
            <StepLabel
              StepIconComponent={(props) => {
                const { active, completed } = props;

                if (completed) {
                  return (
                    <CheckCircleIcon
                      sx={{ color: "#22c55e", fontSize: 28 }}
                    />
                  );
                }

                return (
                  <div
                    className={`w-7 h-7 flex items-center justify-center rounded-full text-xs font-semibold
                    ${
                      active
                        ? "bg-purple-600 text-white"
                        : "bg-gray-300 text-gray-700"
                    }`}
                  >
                    {index + 1}
                  </div>
                );
              }}
            >
              <span className="text-sm font-medium text-gray-700">
                {label}
              </span>
            </StepLabel>
          </Step>
        ))}
      </Stepper>
    </div>
  );
};

export default OrderTracker;