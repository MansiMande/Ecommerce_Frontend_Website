import React, { useEffect } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../State/Auth/Action";

const LoginForm = ({ handleClose, switchToRegister }) => {

  // ✅ Hooks ONLY at top level
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);

  /* ================= LOGIN SUBMIT ================= */

  const handleSubmit = (event) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const userData = {
      email: data.get("email"),
      password: data.get("password"),
    };

    console.log("LOGIN DATA:", userData);

    dispatch(login(userData));
  };

  /* ================= LOGIN SUCCESS EFFECT ================= */

  useEffect(() => {
    if (auth?.user) {
      handleClose();
      navigate("/");
    }
  }, [auth.user]);

  return (
    <Box sx={{ width: "100%" }}>

      {/* TITLE */}
      <Typography
        variant="h5"
        sx={{
          mb: 3,
          fontWeight: 600,
          textAlign: "center",
          color: "#1a1a1a",
        }}
      >
        Login Account
      </Typography>

      <form onSubmit={handleSubmit}>

        <div className="flex flex-col gap-4">

          {/* EMAIL */}
          <TextField
            required
            label="Email"
            name="email"
            type="email"
            fullWidth
          />

          {/* PASSWORD */}
          <TextField
            required
            label="Password"
            name="password"
            type="password"
            fullWidth
          />

          {/* LOGIN BUTTON */}
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              py: 1.5,
              fontWeight: 500,
              fontSize: "15px",
              backgroundColor: "#1976d2",
              "&:hover": {
                backgroundColor: "#1565c0",
              },
            }}
          >
            Login
          </Button>

        </div>
      </form>

      {/* SWITCH TO REGISTER */}
      <div className="flex justify-center flex-col items-center">
        <div className="py-3 flex items-center">
          <p>If you don't have account?</p>
          <Button  type="button" onClick={switchToRegister} size="small">
            Register
          </Button>
        </div>
      </div>

    </Box>
  );
};

export default LoginForm;