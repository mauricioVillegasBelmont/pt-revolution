export type OrderItem = {
	product_id: number;
	quantity: number;
	unitary_price: number;
};

export type CartState = {
	orders: OrderItem[];
	subTotal: number;
	tax: number;
	taxes: number;
	total: number;
	discount: number;
	discountCondition: number;
	totalAfterDiscount: number | null;
};
