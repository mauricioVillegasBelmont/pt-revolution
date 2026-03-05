import React, { useEffect, useState } from "react";

import { Badge, Button, Card } from "flowbite-react";
import "./ProductCard.css";

import type { FakeProduct } from "features/product/interface";
import { BsCartPlusFill, BsCartXFill } from "react-icons/bs";
import UseCart from "src/hooks/UseCart/UseCart";

export type ProductCardProps = FakeProduct & {
	className?: string;
};

const ProductCard: React.FC<ProductCardProps> = (props: ProductCardProps) => {
	const { id, name, price, stock, image, className = "" } = props;
	const { getItemQuantity, addItem, removeItem } = UseCart();
	const [stockAvailable, setStockAvailable] = useState<number>(0);
	const [localQuantity, setLocalQuantity] = useState<number>(0);

	const quantityInCart = getItemQuantity(id);
	const removeFomCartHandler = () => {
		removeItem(id);
	};

	const addToCartHandler = () => {
		addItem({
			id,
			price,
		});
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

	return (
		<>
			<Card
				className={`cards__productCard relative w-full ${className}`}
				imgAlt={name}
				imgSrc={image}>
				<div className="">
					<h2 className="block text-2xl mb-4">{name}</h2>
				</div>
				<div className="flex items-center justify-between gap-4">
					<div className="">
						<span className="block text-sm font-extralight text-gray-900 dark:text-white mr-auto">
							Precio:
						</span>
						<span className="block text-2xl font-bold text-gray-900 dark:text-white mr-auto">
							${price.toFixed(2)}
						</span>
					</div>
					{stockAvailable > 0 ? (
						<Badge
							className="inline-flex py-1 px-3 ml-auto my-auto"
							color="gray">
							{stockAvailable} disponibles
						</Badge>
					) : (
						<Badge className="inline-flex py-1 px-3 ml-auto my-4 " color="gray">
							Agotado
						</Badge>
					)}
				</div>
				<div className="flex items-center justify-between gap-4 mt-auto">
					{quantityInCart > 0 && (
						<>
							<Button color="red" className="" onClick={removeFomCartHandler}>
								<BsCartXFill className="h-5 w-5" />
							</Button>
						</>
					)}
					{stockAvailable > 0 && (
						<>
							<Button
								color="blue"
								className="ml-auto"
								onClick={addToCartHandler}>
								{quantityInCart < 1 ? "Add to Cart" : "Add more"}{" "}
								<BsCartPlusFill className="h-5 w-5 ml-3" />
							</Button>
						</>
					)}
				</div>
			</Card>
		</>
	);
};

export default ProductCard;
