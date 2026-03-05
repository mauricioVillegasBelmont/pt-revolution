import React, { useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import {
	Button,
	Dropdown,
	DropdownDivider,
	DropdownHeader,
} from "flowbite-react";
import DropdownCartItem from "components/Cart/DropdownCartItem";

import { BsCartFill } from "react-icons/bs";
import UseCart from "hooks/UseCart/UseCart";
import UseProducts from "hooks/UseProducts/UseProducts";

export const DropdownCart: React.FC = () => {
	const {
		items,
		subTotal,
		isDiscountApplied,
		taxes,
		total,
		getItemQuantity,
		updateItemQuantity,
		removeItem,
	} = UseCart();
	const { products, getProductById } = UseProducts();
	const location = useLocation();

	const handleIncrement = (id: number) => {
		const product = getProductById(id);
		if (!product) return null;
		const quantity = getItemQuantity(id);
		const max = product.stock;
		if (quantity < max) {
			updateItemQuantity(id, quantity + 1);
		}
	};
	const handleDecrement = (id: number) => {
		const product = getProductById(id);
		if (!product) return null;
		const quantity = getItemQuantity(id);
		if (quantity > 1) {
			updateItemQuantity(id, quantity - 1);
		}
	};
	const handleRemove = (id: number) => {
		removeItem(id);
	};

	const getProductByIdCallback = useCallback(
		(id: number) => {
			return products.find((product) => product.id === Number(id));
		},
		[products],
	);

	return (
		<Dropdown
			arrowIcon={true}
			inline
			label={
				<div className="px-4">
					<BsCartFill size={"1.5rem"} />
				</div>
			}>
			<DropdownHeader>
				<p>Mis compras:</p>
			</DropdownHeader>
			{items.length > 0 ? (
				items.map((item) => {
					const product = getProductByIdCallback(item.product_id);
					if (!product) return null;
					return (
						<DropdownCartItem
							key={item.product_id}
							item={{
								product_id: Number(item.product_id),
								name: product.name,
								price: product.price,
								stock: product.stock,
								quantity: item.quantity,
							}}
							addHandler={() => handleIncrement(item.product_id)}
							removeHandler={() => handleDecrement(item.product_id)}
							clearHandler={() => handleRemove(item.product_id)}
						/>
					);
				})
			) : (
				<div className="px-4 py-3">
					<small>empty</small>
				</div>
			)}
			<DropdownDivider />
			<div className="px-4 py-3">
				<span className="block text-sm">Subtotal: ${subTotal.toFixed(2)}</span>
				<span className="block text-sm">IVA: ${taxes.toFixed(2)}</span>
				<span className="block text-sm">Total: ${total.toFixed(2)}</span>
			</div>
			{isDiscountApplied && (
				<>
					<DropdownDivider />
					<div className="px-4 py-3">
						<span className="block text-md text-green-500">
							Tienes un descuento!
						</span>
					</div>
				</>
			)}
			{items.length > 0 && location.pathname !== "/checkout" && (
				<>
					<DropdownDivider />
					<div className="px-4 py-3">
						<Link to="/checkout">
							<Button as="div">Go to Checkout Page</Button>
						</Link>
					</div>
				</>
			)}
		</Dropdown>
	);
};
