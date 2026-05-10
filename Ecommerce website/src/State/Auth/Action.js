import { API } from "../../Config/apiConfig";
import * as types from "./ActionType";

/* ================= REGISTER ================= */

export const register = (userData) => async (dispatch) => {
  try {
    dispatch({ type: types.REGISTER_REQUEST });

    const { data } = await API.post("/auth/signup", userData);

    console.log("REGISTER RESPONSE:", data);

    // ✅ DO NOT SAVE JWT (backend doesn't send)
    alert("Registered successfully. Please login.");

    dispatch({
      type: types.REGISTER_SUCCESS,
    });

  } catch (error) {
    alert(error.response?.data?.error || "Registration failed");

    dispatch({
      type: types.REGISTER_FAILURE,
      payload: error.response?.data?.error,
    });
  }
};

/* ================= LOGIN ================= */

export const login = (userData) => async (dispatch) => {
  try {
    dispatch({ type: types.LOGIN_REQUEST });

    const { data } = await API.post("/auth/signin", userData);

    if (!data.jwt) {
      alert("User not registered. Please register first.");
      dispatch({ type: types.LOGIN_FAILURE });
      return;
    }

    localStorage.setItem("jwt", data.jwt);

    dispatch({
      type: types.LOGIN_SUCCESS,
      payload: data.jwt,
    });

    // ✅ Fetch user AFTER login
    dispatch(getUser());

  } catch (error) {
    alert("Invalid credentials or user not registered.");

    dispatch({
      type: types.LOGIN_FAILURE,
    });
  }
};

/* ================= GET USER ================= */

export const getUser = () => async (dispatch) => {
  try {
    dispatch({ type: types.GET_USER_REQUEST });

    const { data } = await API.get("/users/profile");

    dispatch({
      type: types.GET_USER_SUCCESS,
      payload: data,
    });

  } catch (error) {
    dispatch({ type: types.GET_USER_FAILURE });
  }
};

/* ================= LOGOUT ================= */

export const logout = () => (dispatch) => {
  localStorage.removeItem("jwt");
  dispatch({ type: types.LOGOUT });
};