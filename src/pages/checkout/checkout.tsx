import React, { useCallback } from "react";
import "./checkout.css";

import { Button, Card } from "flowbite-react";
import CheckoutCard from "src/components/cards/ChecoutCard/CheckoutCard";
import UseCart from "src/hooks/UseCart/UseCart";
import UseProducts from "src/hooks/UseProducts/UseProducts";

export const Checkout: React.FC = () => {
	const {
		items,
		subTotal,
		taxes,
		total,
		totalAfterDiscount,
		isDiscountApplied,
		emptyCart,
		getItemQuantity,
		updateItemQuantity,
		removeItem,
	} = UseCart();
	const { getAllProducts } = UseProducts();
	const products = getAllProducts();

	const getProductByIdCallback = useCallback(
		(id: number | string) => {
			return products.find((product) => product.id === Number(id));
		},
		[products],
	);

	const handleClearCart = () => {
		emptyCart();
	};

	return (
		<div className="container mx-auto my-10">
			<div className="checkout-page">
				<h1 className="checkout-page__title">Checkout</h1>

				{items.length === 0 ? (
					<Card className="checkout-page__empty">
						<p className="checkout-page__empty-message">
							Your cart is empty. Add some products to proceed with checkout.
						</p>
					</Card>
				) : (
					<div className="checkout-page__content">
						<div className="checkout-page__items">
							{items.map((item) => {
								const product = getProductByIdCallback(item.product_id);
								if (!product) return null;
								return (
									<CheckoutCard
										key={item.product_id}
										id={product.id}
										name={product.name}
										price={product.price}
										stock={product.stock}
										image={product.image}
										className=""
										getItemQuantity={getItemQuantity}
										updateItemQuantity={updateItemQuantity}
										removeItem={removeItem}
									/>
								);
							})}
						</div>

						<Card className="checkout-page__summary">
							<h2 className="checkout-page__summary-title">Order Summary</h2>
							<div className="checkout-page__summary-row">
								<span>Subtotal:</span>
								<span>${subTotal.toFixed(2)}</span>
							</div>
							<div className="checkout-page__summary-row">
								<span>IVA (16%):</span>
								<span>${taxes.toFixed(2)}</span>
							</div>
							{isDiscountApplied && totalAfterDiscount !== null && (
								<>
									<div className="checkout-page__summary-row checkout-page__discount">
										<span>Discount (10%):</span>
										<span>-${(total - totalAfterDiscount).toFixed(2)}</span>
									</div>
									<div className="">
										<p className="text-sm text-gray-500 flex justify-between">
											<span>total antes del descuento: </span>
											<span>${total.toFixed(2)}</span>
										</p>
									</div>
								</>
							)}
							<div className="checkout-page__summary-total">
								<span>Total:</span>
								<span>
									$
									{isDiscountApplied && totalAfterDiscount
										? totalAfterDiscount.toFixed(2)
										: total.toFixed(2)}
								</span>
							</div>
							<Button
								color="failure"
								onClick={handleClearCart}
								className="mt-4">
								Clear Cart
							</Button>
						</Card>
					</div>
				)}
			</div>
		</div>
	);
};
