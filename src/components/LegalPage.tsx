import type { ReactNode } from "react";
import { Footer } from "./Footer.tsx";
import { Wordmark } from "./Wordmark.tsx";

type LegalPageProps = {
	title: string;
	/** When this version took effect, e.g. "December 4, 2026". */
	updated: string;
	children: ReactNode;
};

/** The shell for the privacy policy and terms: a plain, readable column. */
export function LegalPage({ title, updated, children }: LegalPageProps) {
	return (
		<div className="flex min-h-dvh flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
			<header className="mx-auto w-full max-w-3xl px-6 pt-10 md:px-12">
				<a href="/" className="inline-block">
					<Wordmark height={26} />
				</a>
			</header>
			<main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12 md:px-12">
				<h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
					{title}
				</h1>
				<p className="mt-2 text-sm text-zinc-500">Last updated {updated}</p>
				<div className="mt-10 space-y-5 leading-relaxed text-zinc-700 dark:text-zinc-300">
					{children}
				</div>
			</main>
			<Footer />
		</div>
	);
}

export function H2({ children }: { children: ReactNode }) {
	return (
		<h2 className="pt-6 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
			{children}
		</h2>
	);
}

export function Ul({ children }: { children: ReactNode }) {
	return <ul className="list-disc space-y-2 pl-6">{children}</ul>;
}
