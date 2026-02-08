import { configureStore } from "@reduxjs/toolkit";
import uiSlice from "./uiStore";
import cartSlice from "./cartStore";


const store = configureStore({
    reducer: { 
        ui: uiSlice.reducer,
        cart: cartSlice.reducer,
    }
});

export default store;