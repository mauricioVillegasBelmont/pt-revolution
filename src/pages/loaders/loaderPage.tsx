import React from "react";
import { Spinner } from "flowbite-react";
import "./loaderPage.css";

export const loaderPage: React.FC = () => {
	return (
		<>
			<div className="loaderPage">
				<Spinner aria-label="Default status example" />;
			</div>
		</>
	);
};
