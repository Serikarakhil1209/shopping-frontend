const initialState = {
  user: null,
  isloggedin: false,
  error: null,
};

export const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case "SIGNUP_SUCCESS":
      return {
        ...state,
        user: action.payload,  
        isloggedin: true,
        error: null,
      };

    case "SIGNUP_FAIL":
      return {
        ...state,
        user: null,
        isloggedin: false,
        error: action.payload,
      };

    case "LOGIN_SUCCESS":
      return {
        ...state,
        user: action.payload,   // full user object
        isloggedin: true,
        error: null,
      };

    case "LOGIN_FAIL":
      return {
        ...state,
        user: null,
        isloggedin: false,
        error: action.payload,
      };

    case "LOGOUT":
      return {
        ...state,
        user: null,
        isloggedin: false,
        error: null,
      };

    default:
      return state;
  }
};
