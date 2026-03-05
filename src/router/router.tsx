import { createBrowserRouter } from "react-router-dom";

import { loaderPage } from "pages/loaders/loaderPage";

import PublicOutlet from "router/PublicOutlet";

import { Home } from "pages/home/home";
import { Checkout } from "pages/checkout/checkout";

export const router = createBrowserRouter([
	{
		path: "/",
		Component: PublicOutlet,
		loader: loaderPage,
		children: [
			{
				path: "",
				Component: Home,
			},
			{
				path: "/checkout",
				Component: Checkout,
				loader: loaderPage,
			},
		],
	},
]);
