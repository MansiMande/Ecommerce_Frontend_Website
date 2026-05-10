import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { register, getUser } from "../../State/Auth/Action";

const RegisterForm = ({ setUser, handleClose, switchToLogin }) => {

    const dispatch = useDispatch();
    const auth = useSelector(state => state.auth);
    const jwt = auth.jwt;

    useEffect(() => {
    if (auth?.message === "Registration successful. Please login.") {
        switchToLogin();
    }
}, [auth.message]);

    const handleSubmit = (event) => {
        event.preventDefault();

        const data = new FormData(event.currentTarget);

        const userData = {
            firstName: data.get("firstName"),
            lastName: data.get("lastName"),
            email: data.get("email"),
            password: data.get("password"),
        };

        dispatch(register(userData));
    };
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
                Create Account
            </Typography>

            <form onSubmit={handleSubmit}>

                {/* ROW WRAPPER */}
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

                    {/* FIRST + LAST NAME ROW */}
                    <div style={{ display: "flex", gap: "16px" }}>
                        <div style={{ flex: 1 }}>
                            <TextField
                                required
                                label="First Name"
                                name="firstName"
                                fullWidth
                            />
                        </div>

                        <div style={{ flex: 1 }}>
                            <TextField
                                required
                                label="Last Name"
                                name="lastName"
                                fullWidth
                            />
                        </div>
                    </div>

                    {/* EMAIL */}
                    <div>
                        <TextField
                            required
                            label="Email"
                            name="email"
                            type="email"
                            fullWidth
                        />
                    </div>

                    {/* PASSWORD */}
                    <div>
                        <TextField
                            required
                            label="Password"
                            name="password"
                            type="password"
                            fullWidth
                        />
                    </div>

                    {/* REGISTER BUTTON */}
                    <div>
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
                            Register
                        </Button>
                    </div>

                </div>
            </form>
            <div className="flex justify-center flex-col items-center">
                <div className="py-3 flex items-center">
                    <p>if you have already account?</p>
                    <Button onClick={switchToLogin}> Login</Button>
                </div>
            </div>
        </Box>
    );
};

export default RegisterForm;