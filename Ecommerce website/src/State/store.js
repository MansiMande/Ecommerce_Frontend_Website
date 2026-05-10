import { combineReducers, legacy_createStore, applyMiddleware } from "redux";
import { thunk }  from "redux-thunk";
import { authReducer } from "./Auth/Reducer";
import customerProductReducer from "./Product/ProductReducer";
import cartReducer from "./Cart/CartReducer";
import { orderReducer } from "./Order/OrderReducer";

const rootReducers = combineReducers({
  auth: authReducer,
  product: customerProductReducer,
  cart: cartReducer,
  order:orderReducer
});

export const store = legacy_createStore(
  rootReducers,
  applyMiddleware(thunk)
);

