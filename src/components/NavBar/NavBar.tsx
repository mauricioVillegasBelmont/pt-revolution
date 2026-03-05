import React from "react";
import "./NavBar.css";
import {
	Navbar,
	NavbarBrand,
	NavbarCollapse,
	NavbarLink,
	NavbarToggle,
} from "flowbite-react";
import { Link, useLocation } from "react-router-dom";

interface CustomNavBarProps {
	cart: React.ReactNode;
	user?: string;
	className?: string;
}
type NavBarProps = CustomNavBarProps & React.HtmlHTMLAttributes<HTMLElement>;

const NavBar: React.FC<NavBarProps> = (props: NavBarProps) => {
	const { cart, className = "" } = props;
	const location = useLocation();

	return (
		<>
			<Navbar
				fluid
				rounded
				className={`navBar sticky top-0 z-50 mb-5 px-4  lg:px-16 ${className}`}>
				{/* @ts-expect-error: NavbarBrand no reconoce la prop 'to' de react-router-dom */}
				<NavbarBrand as={Link} to="/">
					<img
						src="/revolutionCart.svg"
						className="mr-3 h-6 sm:h-9"
						alt="Revolution Cart"
					/>
				</NavbarBrand>
				<div className="flex md:order-2">
					{cart}
					<NavbarToggle />
				</div>
				<NavbarCollapse>
					{/* @ts-expect-error: NavbarBrand no reconoce la prop 'to' de react-router-dom */}
					<NavbarLink as={Link} active={location.pathname === "/"} to="/">
						Home
					</NavbarLink>
					<NavbarLink
						as={Link}
						active={location.pathname === "/checkout"}
						/* @ts-expect-error: NavbarBrand no reconoce la prop 'to' de react-router-dom */
						to="/checkout">
						Checkout
					</NavbarLink>
				</NavbarCollapse>
			</Navbar>
		</>
	);
};

export default NavBar;
