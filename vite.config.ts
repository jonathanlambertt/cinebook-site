import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { createElement, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { defineConfig, type Plugin } from "vite";
import { PROFILE_PLACEHOLDERS } from "./api/profile.ts";
import { Home } from "./src/pages/Home.tsx";
import { Privacy } from "./src/pages/Privacy.tsx";
import { Profile } from "./src/pages/Profile.tsx";
import { Support } from "./src/pages/Support.tsx";
import { Terms } from "./src/pages/Terms.tsx";

// The static pages: the home page, /privacy, /terms, /support, and the
// template that api/profile.ts fills in for profile links
// (cinebook.app/@username).
// Each is a React component that's rendered to plain HTML as the page is built
// or served, so the site ships no JavaScript. vercel.json serves them without
// the .html.
const pages: Record<string, ReactElement> = {
	"/index.html": createElement(Home),
	"/privacy.html": createElement(Privacy),
	"/terms.html": createElement(Terms),
	"/support.html": createElement(Support),
	"/profile-template.html": createElement(Profile, {
		person: PROFILE_PLACEHOLDERS,
	}),
};

// The dev server has no vercel.json, so give it the same clean URLs.
const CLEAN_URLS = new Set([
	"/privacy",
	"/terms",
	"/support",
	"/profile-template",
]);

function prerender(): Plugin {
	return {
		name: "prerender",
		configureServer(server) {
			server.middlewares.use((req, _res, next) => {
				const path = req.url?.split("?")[0];
				if (path && CLEAN_URLS.has(path)) {
					req.url = `${path}.html`;
				}
				next();
			});
		},
		transformIndexHtml: {
			order: "pre",
			handler(html, { path }) {
				const page = pages[path];
				if (!page) return html;
				return html.replace("<!--app-->", renderToStaticMarkup(page));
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
				support: resolve(import.meta.dirname, "support.html"),
				"profile-template": resolve(
					import.meta.dirname,
					"profile-template.html",
				),
			},
		},
	},
});
