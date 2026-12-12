/**
 * The page for a profile link, cinebook.app/@username (rewritten here by
 * vercel.json), opened without the app. With the app installed, iOS opens it
 * there instead (/.well-known/apple-app-site-association).
 *
 * Looks the username up in Supabase, through the `profile_preview` database
 * function: the one thing the publishable key can read without signing in,
 * which gives only the name. Then fills the name into the prerendered
 * profile-template page. A username no one has gets the home page, which
 * links to the App Store too.
 *
 * The pages are fetched from this deployment, since their stylesheet's name
 * changes with each build.
 *
 * Environment: SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY (the app's
 * production project, for Production deployments).
 */

/** Stand-ins for the person, which the template is rendered with. */
export const PROFILE_PLACEHOLDERS = {
	name: "%%NAME%%",
	username: "%%USERNAME%%",
};

// The app's USERNAME_PATTERN, which the database also checks.
const USERNAME_PATTERN = /^[a-z0-9_]{3,20}$/;

type Person = { name: string; username: string };

export async function GET(request: Request): Promise<Response> {
	const username = (
		new URL(request.url).searchParams.get("username") ?? ""
	).toLowerCase();

	let person: Person | null;
	try {
		person = USERNAME_PATTERN.test(username) ? await lookUp(username) : null;
	} catch (error) {
		// The home page still gets them the app; don't let anyone cache it.
		console.error("Profile lookup failed", error);
		return html(await page(request, "/"), 200, "no-store");
	}

	if (!person) {
		return html(
			await page(request, "/"),
			404,
			"public, s-maxage=60, stale-while-revalidate=600",
		);
	}

	const template = await page(request, "/profile-template");
	const name = escapeHtml(person.name);
	const handle = escapeHtml(person.username);
	// Replacer functions, since a replacement string would read "$&" and the
	// like in someone's name as patterns.
	const filled = template
		.replaceAll(PROFILE_PLACEHOLDERS.name, () => name)
		.replaceAll(PROFILE_PLACEHOLDERS.username, () => handle);
	// Names change rarely; an hour-old one is fine.
	return html(filled, 200, "public, s-maxage=300, stale-while-revalidate=3600");
}

/** The person with this username, or null when no one has it. */
async function lookUp(username: string): Promise<Person | null> {
	const url = process.env.SUPABASE_URL;
	const key = process.env.SUPABASE_PUBLISHABLE_KEY;
	if (!url || !key) {
		throw new Error("SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY must be set");
	}

	const response = await fetch(`${url}/rest/v1/rpc/profile_preview`, {
		method: "POST",
		headers: { apikey: key, "Content-Type": "application/json" },
		body: JSON.stringify({ handle: username }),
		signal: AbortSignal.timeout(5000),
	});
	if (!response.ok) {
		throw new Error(`profile_preview: ${response.status}`);
	}

	const rows = (await response.json()) as {
		username: string;
		display_name: string | null;
	}[];
	const row = rows[0];
	if (!row) return null;
	return { name: row.display_name ?? row.username, username: row.username };
}

// The prerendered pages, kept while the function stays warm. They only change
// with a deployment, which starts new instances.
const pages = new Map<string, Promise<string>>();

/** A static page of this deployment, e.g. "/" for the home page. */
function page(request: Request, path: string): Promise<string> {
	let cached = pages.get(path);
	if (!cached) {
		cached = fetchPage(request, path);
		pages.set(path, cached);
		// Try again next time, rather than keep a failure.
		cached.catch(() => pages.delete(path));
	}
	return cached;
}

async function fetchPage(request: Request, path: string): Promise<string> {
	const headers: Record<string, string> = {};
	// Preview deployments sit behind Vercel's login, which this request would
	// otherwise hit. Production has none, and doesn't need it.
	const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
	if (bypass) {
		headers["x-vercel-protection-bypass"] = bypass;
	}
	const response = await fetch(new URL(path, request.url), { headers });
	if (!response.ok) {
		throw new Error(`${path}: ${response.status}`);
	}
	return response.text();
}

function html(body: string, status: number, cacheControl: string): Response {
	return new Response(body, {
		status,
		headers: {
			"Content-Type": "text/html; charset=utf-8",
			"Cache-Control": cacheControl,
		},
	});
}

/** Makes text safe inside HTML, in elements and in quoted attributes. */
function escapeHtml(text: string): string {
	return text
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;");
}
