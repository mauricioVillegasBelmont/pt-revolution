import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { FakeProduct } from "./interface";
import productsData from "features/products.json";

const initialState: FakeProduct[] = productsData;

export const productsSlice = createSlice({
	name: "products",
	initialState: initialState,
	reducers: {
		createProduct: (state, action: PayloadAction<FakeProduct>) => {
			state.push(action.payload);
		},
		updateProduct: (state, action: PayloadAction<FakeProduct>) => {
			const index = state.findIndex(
				(product) => product.id === action.payload.id,
			);
			if (index !== -1) {
				state[index] = action.payload;
			}
		},
		deleteProduct: (state, action: PayloadAction<number | string>) => {
			return state.filter((product) => product.id !== Number(action.payload));
		},
		clearProducts: () => {
			return [...initialState];
		},
	},
});

export const { createProduct, updateProduct, deleteProduct, clearProducts } =
	productsSlice.actions;

export default productsSlice.reducer;
