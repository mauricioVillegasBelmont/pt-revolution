import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import flowbiteReact from "flowbite-react/plugin/vite";

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		tailwindcss(),
		react({
			babel: {
				plugins: [["babel-plugin-react-compiler"]],
			},
		}),
		flowbiteReact()
	],
	resolve: {
		alias: {
			src: "/src",
			assets: "/src/assets",
			components: "/src/components",
			store: "/src/store",
			hooks: "/src/hooks",
			pages: "/src/pages",
			router: "/src/router",
			features: "/src/features",
			templates: "/src/templates",
			utils: "/src/utils",
		},
	},
});