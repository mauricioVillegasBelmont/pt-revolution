import React from "react";
import NavBar from "components/NavBar/NavBar";
interface DisplayFullProps {
	classes?: string;
	children: React.ReactNode;
}
import { DropdownCart } from "components/Cart/DropdownCart";

const DisplayFull: React.FC<DisplayFullProps> = (props: DisplayFullProps) => {
	const { classes, children } = props;
	return (
		<>
			<NavBar cart={<DropdownCart />} />
			<main className={`w-full ${classes ?? ""}`}>{children}</main>
		</>
	);
};

export default DisplayFull;
