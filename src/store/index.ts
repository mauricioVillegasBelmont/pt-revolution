import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";

import cartReducer from "features/cart/CartSlice";
import productsReducer from "features/product/productsSlice";

export const store = configureStore({
	reducer: {
		products: productsReducer,
		cart: cartReducer,
	},
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

setupListeners(store.dispatch);
