import { Outlet } from "react-router-dom";
import DisplayFull from "templates/display-full";

export default function PublicOutlet() {
	return (
		<>
			<DisplayFull>
				<Outlet />
			</DisplayFull>
		</>
	);
}
