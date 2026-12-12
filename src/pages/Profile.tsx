import { AppStoreBadge } from "../components/AppStoreBadge.tsx";
import { Footer } from "../components/Footer.tsx";
import { Logo } from "../components/Logo.tsx";

/** Whose profile link was opened. */
export type Person = {
	/** Their display name, else their username. */
	name: string;
	username: string;
};

type ProfileProps = {
	person: Person;
};

/**
 * The page for a profile link (cinebook.app/@username) opened without the app:
 * whose profile it is, and the App Store badge.
 *
 * It's prerendered with placeholders in place of the name and username, which
 * `api/profile.ts` fills in for each link.
 */
export function Profile({ person }: ProfileProps) {
	return (
		<div className="vignette flex min-h-dvh flex-col text-zinc-50">
			<header className="mx-auto w-full max-w-md px-6 pt-10 text-center">
				<a href="/" className="inline-block">
					<Logo height={22} />
				</a>
			</header>
			<main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-6 py-14 text-center">
				<h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
					{person.name}
				</h1>
				<p className="mt-2 text-lg text-zinc-400">@{person.username}</p>
				<p className="mt-8 text-lg text-zinc-300">
					is on Cinebook. Join to follow them and see the movies they log and
					rate.
				</p>
				<AppStoreBadge className="mt-10" />
				<div className="mt-10 space-y-2 text-sm text-zinc-400">
					<p>
						New to Cinebook? Once you've signed up, search for @
						{person.username} to follow them.
					</p>
					<p>
						Already installed? Tap the original link again to open their
						profile.
					</p>
				</div>
			</main>
			<Footer />
		</div>
	);
}
