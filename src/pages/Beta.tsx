import { Footer } from "../components/Footer.tsx";
import { Wordmark } from "../components/Wordmark.tsx";

/** Whose profile link was opened. */
export type Person = {
	/** Their display name, else their username. */
	name: string;
	username: string;
};

type BetaProps = {
	/** Where "Get the beta" goes: TestFlight now, the App Store at launch. */
	betaUrl: string;
	/** Set on a profile link's page; left out on the plain beta page. */
	person?: Person;
};

/**
 * The page for a profile link (cinebook.app/@username) opened without the app,
 * which says whose profile it is and links to the beta. Without a person, the
 * plain beta page, also shown for a username no one has.
 *
 * The profile version is prerendered with placeholders in place of the name
 * and username, which `api/profile.ts` fills in for each link.
 */
export function Beta({ betaUrl, person }: BetaProps) {
	return (
		<div className="vignette flex min-h-dvh flex-col text-zinc-50">
			<header className="mx-auto w-full max-w-md px-6 pt-10 text-center">
				<a href="/" className="inline-block">
					<Wordmark height={26} />
				</a>
			</header>
			<main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-6 py-14 text-center">
				{person ? (
					<>
						<h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
							{person.name}
						</h1>
						<p className="mt-2 text-lg text-zinc-400">@{person.username}</p>
						<p className="mt-8 text-lg text-zinc-300">
							is on Cinebook. Join to follow them and see the movies they log
							and rate.
						</p>
					</>
				) : (
					<>
						<h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
							Cinebook is in beta
						</h1>
						<p className="mt-6 text-lg text-zinc-300">
							Rate, log, and share your movie taste with friends.
						</p>
					</>
				)}
				<a
					href={betaUrl}
					className="mt-10 inline-flex w-full items-center justify-center rounded-full bg-zinc-50 px-8 py-4 text-base font-semibold text-zinc-950 shadow-lg shadow-black/50 transition-colors hover:bg-zinc-300 focus-visible:bg-zinc-300"
				>
					Get the beta
				</a>
				<p className="mt-4 text-sm text-zinc-500">
					For iPhone, through Apple's TestFlight app.
				</p>
				{person && (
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
				)}
			</main>
			<Footer />
		</div>
	);
}
