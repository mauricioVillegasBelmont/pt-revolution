import React, { useEffect, useState } from "react";

import { Button, Card, TextInput } from "flowbite-react";
import "./CheckoutCard.css";

import { BsCartXFill, BsDashLg, BsPlusLg } from "react-icons/bs";
import type { FakeProduct } from "features/product/interface";

export type CheckoutCardProps = FakeProduct & {
	className?: string;
	getItemQuantity: (id: number) => number;
	updateItemQuantity: (id: number, quantity: number) => void;
	removeItem: (id: number) => void;
};

const CheckoutCard: React.FC<CheckoutCardProps> = (
	props: CheckoutCardProps,
) => {
	const {
		id,
		name,
		price,
		stock,
		image,
		className = "",
		getItemQuantity,
		updateItemQuantity,
		removeItem,
	} = props;

	const [localQuantity, setLocalQuantity] = useState<number>(0);
	const [itemSubtotal, setItemSubtotal] = useState<number>(0);
	const [stockAvailable, setStockAvailable] = useState<number>(0);

	const handleIncrement = () => {
		const max = stock;
		if (localQuantity < max) {
			updateItemQuantity(id, localQuantity + 1);
		}
	};

	const handleDecrement = () => {
		if (localQuantity > 1) {
			updateItemQuantity(id, localQuantity - 1);
		}
	};

	const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (!e.target.value) return;
		const value = Number(e.target.value);
		if (value > 0 && value <= stock) {
			updateItemQuantity(id, value);
		}
	};

	const handleRemove = () => {
		removeItem(id);
	};

	useEffect(() => {
		const quantity = getItemQuantity(id);
		setLocalQuantity(quantity);
	}, [getItemQuantity, id]);

	useEffect(() => {
		if (localQuantity > 0) {
			setStockAvailable(Math.max(0, stock - localQuantity));
		} else {
			setStockAvailable(stock);
		}
	}, [id, stock, localQuantity]);

	useEffect(() => {
		setItemSubtotal(localQuantity * price);
	}, [localQuantity, price]);

	console.log(stockAvailable);

	return (
		<>
			<Card
				className={`w-full ${className}`}
				horizontal
				imgAlt={name}
				imgSrc={image}>
				<div className="">
					<div className="checkout-card__info">
						<h2 className="checkout-card__title">{name}</h2>
						<span className="checkout-card__price">
							Unit price: ${price.toFixed(2)}
						</span>
					</div>
					<div className="checkout-card__controls">
						<div className="checkout-card__quantity">
							<Button
								color="light"
								size="sm"
								onClick={handleDecrement}
								disabled={localQuantity <= 1}>
								<BsDashLg className="h-4 w-4" />
							</Button>
							<TextInput
								type="number"
								min={1}
								max={stock}
								value={localQuantity.toString()}
								onChange={handleQuantityChange}
								className="checkout-card__quantity-input w-16 text-center"
							/>
							<Button color="light" size="sm" onClick={handleIncrement}>
								<BsPlusLg className="h-4 w-4" />
							</Button>
						</div>
						<p className="checkout-card__subtotal">
							<span className="block">Subtotal:</span>
							<span className="block">${itemSubtotal.toFixed(2)}</span>
						</p>
					</div>
					<div className="mt-4">
						<Button
							color="red"
							size="sm"
							onClick={handleRemove}
							className="checkout-card__remove">
							Eliminar <BsCartXFill className="h-5 w-5 ml-3" />
						</Button>
					</div>
				</div>
			</Card>
		</>
	);
};

export default CheckoutCard;
