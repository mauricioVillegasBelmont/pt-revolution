import React from "react";
import { Badge, Button } from "flowbite-react";
import { FaTrash } from "react-icons/fa";
import {
	MdOutlineAddCircleOutline,
	MdOutlineRemoveCircleOutline,
} from "react-icons/md";
export interface itemInterface {
	product_id: number;
	name: string;
	price: number;
	stock: number;
	quantity: number;
}
export interface DropdownCartItemProps {
	item: itemInterface;
	addHandler: () => void;
	removeHandler: () => void;
	clearHandler: () => void;
}

const DropdownCartItem: React.FC<DropdownCartItemProps> = (props) => {
	const { item, addHandler, removeHandler, clearHandler } = props;

	return (
		<>
			<div key={item.product_id} className="flex flex-row gap-3 w-100 px-4">
				<div className="flex grow max-w-5/8">
					<Badge className="mr-3">{item.quantity}</Badge>
					<span className="truncate">{item.name}</span>
				</div>
				<div className="flex justify-end gap-2">
					<Button
						size="sm"
						color=""
						className=""
						disabled={item.quantity === item.stock}
						pill
						onClick={() => addHandler()}>
						<MdOutlineAddCircleOutline />
					</Button>
					<Button
						size="sm"
						color=""
						className=""
						disabled={item.quantity - 1 < 1}
						pill
						onClick={() => removeHandler()}>
						<MdOutlineRemoveCircleOutline />
					</Button>
					<Button
						size="sm"
						color="failure"
						className=""
						pill
						onClick={() => clearHandler()}>
						<FaTrash />
					</Button>
				</div>
			</div>
		</>
	);
};
export default DropdownCartItem;
