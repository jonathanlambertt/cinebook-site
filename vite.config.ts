import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { createElement, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { defineConfig, loadEnv, type Plugin } from "vite";
import { PROFILE_PLACEHOLDERS } from "./api/profile.ts";
import { Beta } from "./src/pages/Beta.tsx";
import { Home } from "./src/pages/Home.tsx";
import { Privacy } from "./src/pages/Privacy.tsx";
import { Support } from "./src/pages/Support.tsx";
import { Terms } from "./src/pages/Terms.tsx";

// The static pages: the home page, /privacy, /terms, /support, /beta, and the
// template that api/profile.ts fills in for profile links
// (cinebook.app/@username).
// Each is a React component that's rendered to plain HTML as the page is built
// or served, so the site ships no JavaScript. vercel.json serves them without
// the .html.
function pages(betaUrl: string): Record<string, ReactElement> {
	return {
		"/index.html": createElement(Home),
		"/privacy.html": createElement(Privacy),
		"/terms.html": createElement(Terms),
		"/support.html": createElement(Support),
		"/beta.html": createElement(Beta, { betaUrl }),
		"/profile-template.html": createElement(Beta, {
			betaUrl,
			person: PROFILE_PLACEHOLDERS,
		}),
	};
}

// The dev server has no vercel.json, so give it the same clean URLs.
const CLEAN_URLS = new Set([
	"/privacy",
	"/terms",
	"/support",
	"/beta",
	"/profile-template",
]);

function prerender(betaUrl: string): Plugin {
	const rendered = pages(betaUrl);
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
				const page = rendered[path];
				if (!page) return html;
				return html.replace("<!--app-->", renderToStaticMarkup(page));
			},
		},
	};
}

/**
 * Where "Get the beta" goes, from the TESTFLIGHT_URL environment variable (in
 * Vercel, or .env.local), read as the site is built: change it there, then
 * redeploy. Swap in the App Store link at launch. Production builds fail
 * without it, rather than ship a dead button.
 */
function betaUrl(mode: string): string {
	const url = loadEnv(mode, import.meta.dirname, "").TESTFLIGHT_URL;
	if (url) return url;
	if (process.env.VERCEL_ENV === "production") {
		throw new Error("Set TESTFLIGHT_URL in the Vercel project's environment.");
	}
	return "https://testflight.apple.com/";
}

export default defineConfig(({ mode }) => ({
	plugins: [tailwindcss(), viteReact(), prerender(betaUrl(mode))],
	build: {
		rollupOptions: {
			input: {
				index: resolve(import.meta.dirname, "index.html"),
				privacy: resolve(import.meta.dirname, "privacy.html"),
				terms: resolve(import.meta.dirname, "terms.html"),
				support: resolve(import.meta.dirname, "support.html"),
				beta: resolve(import.meta.dirname, "beta.html"),
				"profile-template": resolve(
					import.meta.dirname,
					"profile-template.html",
				),
			},
		},
	},
}));
