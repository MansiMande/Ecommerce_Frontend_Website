import API from "../../Config/apiConfig";

import {
  CREATE_PAYMENT_REQUEST,
  CREATE_PAYMENT_SUCCESS,
  CREATE_PAYMENT_FAILURE,
  UPDATE_PAYMENT_REQUEST,
  UPDATE_PAYMENT_SUCCESS,
  UPDATE_PAYMENT_FAILURE,
} from './PaymentActionType';


export const createPayment = (orderId, jwt) => async (dispatch) => {

  dispatch({ type: CREATE_PAYMENT_REQUEST });

  try {
    const config = {
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    };

    const { data } = await API.post(`/payment/${orderId}`, {}, config);

    if (data.payment_link_url) {
      window.location.href = data.payment_link_url;
    }

    dispatch({
      type: CREATE_PAYMENT_SUCCESS,
      payload: data,
    });

  } catch (error) {
    dispatch({
      type: CREATE_PAYMENT_FAILURE,
      payload: error.message,
    });
  }
};


export const updatePayment = (reqData) => async (dispatch) => {

  dispatch({ type: UPDATE_PAYMENT_REQUEST });

  try {
    const config = {
      headers: {
        Authorization: `Bearer ${reqData.jwt}`,
      },
    };

    const { data } = await API.get(
      `/payment?payment_id=${reqData.paymentId}&order_id=${reqData.orderId}`,
      config
    );

    dispatch({
      type: UPDATE_PAYMENT_SUCCESS,
      payload: data,
    });
 return data; 

  } catch (error) {
    dispatch({
      type: UPDATE_PAYMENT_FAILURE,
      payload: error.message,
    });
  }
};