const linkClass =
	"transition-colors hover:text-zinc-900 focus-visible:text-zinc-900 dark:hover:text-zinc-50 dark:focus-visible:text-zinc-50";

export const SUPPORT_EMAIL = "support@cinebook.app";

export function Footer() {
	return (
		<footer className="border-t border-zinc-200 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
			<div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 md:px-12 lg:px-20">
				<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
					<p>© {new Date().getFullYear()} Augment Software, LLC</p>
					<nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-2">
						<a href="/privacy" className={linkClass}>
							Privacy
						</a>
						<a href="/terms" className={linkClass}>
							Terms
						</a>
						<a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>
							{SUPPORT_EMAIL}
						</a>
					</nav>
				</div>
				<div className="flex max-w-xl flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
					<a
						href="https://www.themoviedb.org"
						target="_blank"
						rel="noopener noreferrer"
						className="shrink-0"
					>
						<img
							src="/tmdb.svg"
							width={273}
							height={36}
							alt="TMDB"
							className="h-3 w-auto"
						/>
					</a>
					<p className="text-xs text-zinc-500">
						This product uses TMDB and the TMDB APIs but is not endorsed,
						certified, or otherwise approved by TMDB.
					</p>
				</div>
			</div>
		</footer>
	);
}
