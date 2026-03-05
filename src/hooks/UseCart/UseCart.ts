import { useSelector, useDispatch } from "react-redux";
import {
	addToCart,
	clearCart,
	removeFromCart,
	clearItemFromCart,
	updateCartItemAmount,
	setDiscount,
	setDiscountCondition,
	selectCartItems,
	selectCartSubTotal,
	selectCartTaxes,
	selectCartTotal,
	selectCartTotalAfterDiscount,
	selectCartDiscount,
	selectDiscountCondition,
	selectIsDiscountApplied,
	selectCartItemCount,
} from "features/cart/CartSlice";
import type { FakeProduct } from "features/product/interface";

const UseCart = () => {
	const dispatch = useDispatch();

	// Valores directos del store
	const items = useSelector(selectCartItems);
	const subTotal = useSelector(selectCartSubTotal);
	const taxes = useSelector(selectCartTaxes);
	const total = useSelector(selectCartTotal);
	const totalAfterDiscount = useSelector(selectCartTotalAfterDiscount);
	const discount = useSelector(selectCartDiscount);
	const discountCondition = useSelector(selectDiscountCondition);
	const isDiscountApplied = useSelector(selectIsDiscountApplied);
	const itemCount = useSelector(selectCartItemCount);

	// Funciones helpers
	const getItemById = (id: number) =>
		items.find((item) => item.product_id === id);

	const getItemQuantity = (id: number) =>
		items.find((item) => item.product_id === id)?.quantity || 0;

	const isInCart = (id: number) => items.some((item) => item.product_id === id);

	// Mutations
	const addItem = (product: Pick<FakeProduct, "id" | "price">) =>
		dispatch(addToCart(product));
	const removeItem = (id: number) => dispatch(removeFromCart(id));
	const updateItemQuantity = (product_id: number, quantity: number) =>
		dispatch(updateCartItemAmount({ product_id, quantity }));
	const clearItem = (id: number) => dispatch(clearItemFromCart(id));
	const emptyCart = () => dispatch(clearCart());
	const applyDiscount = (value: number) => dispatch(setDiscount(value));
	const setMinimumForDiscount = (value: number) =>
		dispatch(setDiscountCondition(value));

	return {
		// Estado
		items,
		subTotal,
		taxes,
		total,
		totalAfterDiscount,
		discount,
		discountCondition,
		isDiscountApplied,
		itemCount,

		// Helpers
		getItemById,
		getItemQuantity,
		isInCart,

		// Mutations
		addItem,
		removeItem,
		updateItemQuantity,
		clearItem,
		emptyCart,
		applyDiscount,
		setMinimumForDiscount,
	};
};

export default UseCart;
