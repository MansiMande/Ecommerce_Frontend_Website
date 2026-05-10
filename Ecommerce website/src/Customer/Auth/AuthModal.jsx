import React from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import RegisterForm from "./RegisterForm";
import { useLocation } from "react-router-dom";
import LoginForm from "./LoginForm";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 420,
  bgcolor: "background.paper",
  borderRadius: 2,
  boxShadow: 24,
  p: 4,
};

const AuthModal = ({ open, handleClose, setUser, authMode, setAuthMode }) => {
  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        {authMode === "login" ? (
          <LoginForm
            setUser={setUser}
            handleClose={handleClose}
            switchToRegister={() => setAuthMode("register")}
          />
        ) : (
          <RegisterForm
            setUser={setUser}
            handleClose={handleClose}
            switchToLogin={() => setAuthMode("login")}
          />
        )}
      </Box>
    </Modal>
  );
};

export default AuthModal;