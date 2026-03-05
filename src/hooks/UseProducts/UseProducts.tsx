import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "src/store";
import {
	createProduct,
	updateProduct,
	deleteProduct,
	clearProducts,
} from "features/product/productsSlice";
import type { FakeProduct } from "features/product/interface";

const UseProducts = () => {
	const dispatch = useDispatch();
	const products = useSelector((state: RootState) => state.products);

	const GetAllProducts = () => {
		return products;
	};

	const GetProductById = (id: number | string) => {
		return products.find((product) => product.id === Number(id));
	};

	const CreateProductMutation = (product: FakeProduct) => {
		dispatch(createProduct(product));
	};

	const UpdateProductMutation = (product: FakeProduct) => {
		dispatch(updateProduct(product));
	};

	const DeleteProductMutation = (id: number | string) => {
		dispatch(deleteProduct(id));
	};

	const ClearProductsMutation = () => {
		dispatch(clearProducts());
	};

	return {
		// Datos
		products,
		getAllProducts: GetAllProducts,
		getProductById: GetProductById,

		// Mutaciones
		createProduct: CreateProductMutation,
		updateProduct: UpdateProductMutation,
		deleteProduct: DeleteProductMutation,
		clearProducts: ClearProductsMutation,
	};
};

export default UseProducts;
