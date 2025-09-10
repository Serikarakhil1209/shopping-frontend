import { legacy_createStore, combineReducers, applyMiddleware, compose } from "redux";
import {thunk} from "redux-thunk"; 
import { authReducer } from "./auth/reducer"; 
import { productReducer } from "./Prdoucts/reducer";



const rootReducer = combineReducers({
  auth: authReducer,
  adddProduct : productReducer,
});


const composer = compose(applyMiddleware(thunk));


export const store = legacy_createStore(rootReducer, composer);
