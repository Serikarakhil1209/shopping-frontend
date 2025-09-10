import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const signupAction = (userdetails) => {
  return async (dispatch) => {
    try {
      const res = await axios.post(`${API_URL}/auth/signup`, userdetails);
     console.log("from signup",res)
      dispatch({
        type: "SIGNUP_SUCCESS",
        payload: res.data, // API must return user object
      });
    } catch (error) {
      dispatch({
        type: "SIGNUP_FAIL",
        payload:
          error.response?.data?.message || error.message,
      });
    }
  };
};

export const logginAction = (userdata) => {
  return async (dispatch) => {
    try {
      const res = await axios.post(`${API_URL}/auth/login`, userdata);
      console.log("Login API Response:", res.data);

      dispatch({
        type: "LOGIN_SUCCESS",
        payload: res.data, 
      });
    } catch (error) {
      dispatch({
        type: "LOGIN_FAIL",
        payload:
          error.response?.data?.message || error.message,
      });
    }
  };
};

export const logoutfunctin = () => (dispatch) => {
  dispatch({ type: "LOGOUT" });
  localStorage.removeItem("user");
};
