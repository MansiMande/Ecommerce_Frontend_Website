import * as types from "./ActionType";

const initialState = {
  jwt: null,
  user: null,
  loading: false,
  error: null,
};

export const authReducer = (state = initialState, action) => {

  switch (action.type) {

    case types.REGISTER_REQUEST:
    case types.LOGIN_REQUEST:
    case types.GET_USER_REQUEST:
      return { ...state, loading: true };

    case types.REGISTER_SUCCESS:
      return { ...state, loading: false };

    case types.LOGIN_SUCCESS:
      return { ...state, jwt: action.payload, loading: false };

    case types.GET_USER_SUCCESS:
      return { ...state, user: action.payload, loading: false };

    case types.LOGIN_FAILURE:
    case types.REGISTER_FAILURE:
    case types.GET_USER_FAILURE:
      return { ...state, loading: false };

    case types.LOGOUT:
      return initialState;

    default:
      return state;
  }
};