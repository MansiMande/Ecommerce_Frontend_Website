import API from "../../Config/apiConfig";

import {
  ADD_ITEM_TO_CART_REQUEST,
  ADD_ITEM_TO_CART_SUCCESS,
  ADD_ITEM_TO_CART_FAILURE,
  GET_CART_FAILURE,
  GET_CART_REQUEST,
  GET_CART_SUCCESS,
  REMOVE_CART_ITEM_FAILURE,
  REMOVE_CART_ITEM_REQUEST,
  REMOVE_CART_ITEM_SUCCESS,
  UPDATE_CART_ITEM_FAILURE,
  UPDATE_CART_ITEM_REQUEST,
  UPDATE_CART_ITEM_SUCCESS,
} from "./CartActionType";

/* ================= ADD ITEM ================= */
export const addItemToCart = (reqData) => async (dispatch) => {
  try {
    dispatch({ type: ADD_ITEM_TO_CART_REQUEST });

    // ✅ get jwt (NO functionality change)
    const jwt = localStorage.getItem("jwt");

    const config = {
      headers: {
        Authorization: `Bearer ${jwt}`,
        "Content-Type": "application/json",
      },
    };

    const { data } = await API.post(
      "/cart/add",
      reqData,
      config
    );

    dispatch({
      type: ADD_ITEM_TO_CART_SUCCESS,
      payload: data,
    });

  } catch (error) {
    dispatch({
      type: ADD_ITEM_TO_CART_FAILURE,
      payload:
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message,
    });
  }
};

/* ================= GET CART ================= */
export const getCart = () => async (dispatch) => {
  try {
    dispatch({ type: GET_CART_REQUEST });

    const jwt = localStorage.getItem("jwt");

    const { data } = await API.get("/cart/", {
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    });

    dispatch({
      type: GET_CART_SUCCESS,
      payload: data,
    });
    console.log("cart", data)

  } catch (error) {
    dispatch({
      type: GET_CART_FAILURE,
      payload: error.message,
    });
  }
};

/* ================= REMOVE ITEM ================= */
export const removeCartItem = (cartItemId) => async (dispatch) => {
  try {
    dispatch({ type: REMOVE_CART_ITEM_REQUEST });

    const jwt = localStorage.getItem("jwt");
    const config = {
      headers: {
        Authorization: `Bearer ${jwt}`,  // ✅
        "Content-Type": "application/json",
      },
    };

    await API.delete(
      `/cart_items/${cartItemId}`,
      config
    );

    dispatch({
      type: REMOVE_CART_ITEM_SUCCESS,
      payload: cartItemId,
    });
    
     dispatch(getCart());

  } catch (error) {
    dispatch({
      type: REMOVE_CART_ITEM_FAILURE,
      payload: error.message,
    });
  }
};

/* ================= UPDATE ITEM ================= */
export const updateCartItem = (reqData) => async (dispatch) => {
  try {
    dispatch({ type: UPDATE_CART_ITEM_REQUEST });

    const config = {
      headers: {
        Authorization: `Bearer ${reqData.jwt}`,
        "Content-Type": "application/json",
      },
    };

    const { data } = await API.put(`/cart_items/${reqData.cartItemId}`, reqData.data, config)

    console.log("updated cartitem ", data);

    dispatch({
      type: UPDATE_CART_ITEM_SUCCESS,
      payload: data,
    });
    dispatch(getCart());
  } catch (error) {
    dispatch({
      type: UPDATE_CART_ITEM_FAILURE,
      payload: error.message,
    });
  }
};