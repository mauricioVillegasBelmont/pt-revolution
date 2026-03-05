import React from "react";
import "./home.css";
import UseProducts from "src/hooks/UseProducts/UseProducts";
import ProductCard from "src/components/cards/ProductCard/ProductCard";

export const Home: React.FC = () => {
	const { getAllProducts } = UseProducts();
	const products = getAllProducts();

	return (
		<>
			<div className="container mx-auto my-10">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
					{products.map((product) => (
						<ProductCard key={product.id} {...product} className="" />
					))}
				</div>
			</div>
		</>
	);
};
