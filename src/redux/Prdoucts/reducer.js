
const initialState = {
  products: [],     
  loading: false,   
  error: null,      
  success: false, 
  Product:null ,
  viewProduct:null
};

export const productReducer = (state = initialState, action) => {
 
  switch (action.type) {
  

    case "PRODUCT_ADDED":
      return {
        ...state,
        loading: false,
        success: true,
        products: [...state.products, action.payload], 
      };

    case "PRODUCT_ADD_FAILED":
      return {
        ...state,
        loading: false,
        error: action.payload,
        success: false,
      };
    case "Product":
    return {
    ...state,
    Product:action.payload
    }
    case "Fail_to_view":
      return {
        ...state,
        viewProduct: action.payload
      }

    default:
      return state;
  }
};
