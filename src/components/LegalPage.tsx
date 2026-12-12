import type { ReactNode } from "react";
import { Footer } from "./Footer.tsx";
import { Logo } from "./Logo.tsx";

type LegalPageProps = {
	title: string;
	/**
	 * When this version took effect, e.g. "December 4, 2026". Left out on
	 * pages that aren't policies, such as Support.
	 */
	updated?: string;
	children: ReactNode;
};

/**
 * The shell for the privacy policy, terms and support page: a plain, readable
 * column.
 */
export function LegalPage({ title, updated, children }: LegalPageProps) {
	return (
		<div className="flex min-h-dvh flex-col bg-zinc-950 text-zinc-50">
			<header className="mx-auto w-full max-w-3xl px-6 pt-10 md:px-12">
				<a href="/" className="inline-block">
					<Logo height={22} />
				</a>
			</header>
			<main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12 md:px-12">
				<h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
					{title}
				</h1>
				{updated && (
					<p className="mt-2 text-sm text-zinc-500">Last updated {updated}</p>
				)}
				<div className="mt-10 space-y-5 leading-relaxed text-zinc-300">
					{children}
				</div>
			</main>
			<Footer />
		</div>
	);
}

export function H2({ children }: { children: ReactNode }) {
	return (
		<h2 className="pt-6 text-xl font-semibold tracking-tight text-zinc-50">
			{children}
		</h2>
	);
}

export function Ul({ children }: { children: ReactNode }) {
	return <ul className="list-disc space-y-2 pl-6">{children}</ul>;
}
