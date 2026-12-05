import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { type ComponentType, createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { defineConfig, type Plugin } from "vite";
import { Home } from "./src/pages/Home.tsx";
import { Privacy } from "./src/pages/Privacy.tsx";
import { Terms } from "./src/pages/Terms.tsx";

// Three static pages: the home page, /privacy and /terms. Each is a React
// component that's rendered to plain HTML as the page is built or served, so
// the site ships no JavaScript. vercel.json serves them without the .html.
const pages: Record<string, ComponentType> = {
	"/index.html": Home,
	"/privacy.html": Privacy,
	"/terms.html": Terms,
};

function prerender(): Plugin {
	return {
		name: "prerender",
		// The dev server has no vercel.json, so give it the same clean URLs.
		configureServer(server) {
			server.middlewares.use((req, _res, next) => {
				const path = req.url?.split("?")[0];
				if (path === "/privacy" || path === "/terms") {
					req.url = `${path}.html`;
				}
				next();
			});
		},
		transformIndexHtml: {
			order: "pre",
			handler(html, { path }) {
				const Page = pages[path];
				if (!Page) return html;
				return html.replace(
					"<!--app-->",
					renderToStaticMarkup(createElement(Page)),
				);
			},
		},
	};
}

export default defineConfig({
	plugins: [tailwindcss(), viteReact(), prerender()],
	build: {
		rollupOptions: {
			input: {
				index: resolve(import.meta.dirname, "index.html"),
				privacy: resolve(import.meta.dirname, "privacy.html"),
				terms: resolve(import.meta.dirname, "terms.html"),
			},
		},
	},
});
