import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "src/store";
import type { FakeProduct } from "features/product/interface";
import type { CartState } from "./interfaces";

const initialState: CartState = {
	orders: [],
	subTotal: 0,
	tax: 0.16,
	taxes: 0,
	total: 0,
	discount: 0.1,
	discountCondition: 1000,
	totalAfterDiscount: null,
};

const calculateTotals = (state: CartState) => {
	state.subTotal = state.orders.reduce(
		(sum, item) => sum + item.quantity * item.unitary_price,
		0,
	);
	state.taxes = state.subTotal * state.tax;
	state.total = state.subTotal + state.taxes;

	if (state.total > state.discountCondition) {
		state.totalAfterDiscount = state.total * (1 - state.discount);
	} else {
		state.totalAfterDiscount = null;
	}
};

const cartSlice = createSlice({
	name: "cart",
	initialState: initialState,
	reducers: {
		addToCart: (
			state,
			action: PayloadAction<Pick<FakeProduct, "id" | "price">>,
		) => {
			const existingItem = state.orders.find(
				(order) => order.product_id === action.payload.id,
			);
			if (existingItem) {
				existingItem.quantity += 1;
			} else {
				state.orders.push({
					product_id: action.payload.id,
					quantity: 1,
					unitary_price: action.payload.price,
				});
			}
			calculateTotals(state);
		},
		updateCartItemAmount: (
			state,
			action: PayloadAction<{ product_id: number; quantity: number }>,
		) => {
			const { product_id, quantity } = action.payload;
			const item = state.orders.find(
				(order) => order.product_id === product_id,
			);
			if (item) {
				item.quantity = Math.max(0, quantity);
			}
			calculateTotals(state);
		},
		removeFromCart: (state, action: PayloadAction<number>) => {
			state.orders = state.orders.filter(
				(order) => order.product_id !== action.payload,
			);
			calculateTotals(state);
		},
		clearItemFromCart: (state, action: PayloadAction<number>) => {
			const item = state.orders.find(
				(order) => order.product_id === action.payload,
			);
			if (item) {
				item.quantity = 0;
			}
			state.orders = state.orders.filter((order) => order.quantity > 0);
			calculateTotals(state);
		},
		clearCart: () => {
			return { ...initialState };
		},
		setDiscount: (state, action: PayloadAction<number>) => {
			state.discount = action.payload;
			calculateTotals(state);
		},
		setDiscountCondition: (state, action: PayloadAction<number>) => {
			state.discountCondition = action.payload;
			calculateTotals(state);
		},
	},
});

export const {
	addToCart,
	updateCartItemAmount,
	removeFromCart,
	clearItemFromCart,
	clearCart,
	setDiscount,
	setDiscountCondition,
} = cartSlice.actions;

export default cartSlice.reducer;

export const selectCurrentCart = (state: RootState) => state.cart;
export const selectCartItems = (state: RootState) => state.cart.orders;
export const selectCartTotal = (state: RootState) => state.cart.total;
export const selectCartSubTotal = (state: RootState) => state.cart.subTotal;
export const selectCartTaxes = (state: RootState) => state.cart.taxes;
export const selectCartTotalAfterDiscount = (state: RootState) =>
	state.cart.totalAfterDiscount;
export const selectCartDiscount = (state: RootState) => state.cart.discount;
export const selectDiscountCondition = (state: RootState) =>
	state.cart.discountCondition;
export const selectIsDiscountApplied = (state: RootState) =>
	state.cart.totalAfterDiscount !== null;
export const selectCartItemCount = (state: RootState) =>
	state.cart.orders.reduce((sum, item) => sum + item.quantity, 0);
