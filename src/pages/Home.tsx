import { NotebookPen, Star, Users } from "lucide-react";
import { Footer } from "../components/Footer.tsx";
import { Logo } from "../components/Logo.tsx";
import { PhoneFrame } from "../components/PhoneFrame.tsx";

// The app's landing screen (app/index.tsx) used to show these lines. Keep the
// icons in step with the app's: a rating is a star.
const FEATURES = [
	{ text: "Log every movie you see", Icon: NotebookPen },
	{ text: "Rate them from 1 to 10", Icon: Star },
	{ text: "See what friends watch", Icon: Users },
] as const;

export function Home() {
	return (
		<div className="vignette flex min-h-dvh flex-col text-zinc-50">
			<main className="mx-auto grid w-full max-w-5xl flex-1 items-center gap-14 px-6 py-14 md:grid-cols-2 md:py-8 md:gap-10 md:px-12 lg:px-20">
				<div className="text-center md:text-left">
					<h1 className="flex justify-center md:justify-start">
						<Logo height={36} />
					</h1>
					<p className="mt-6 text-lg text-zinc-400">
						Rate, log, and share your movie taste with friends.
					</p>
					<ul className="mt-8 inline-flex flex-col gap-4 text-left">
						{FEATURES.map(({ text, Icon }) => (
							<li key={text} className="flex items-center gap-3">
								<Icon aria-hidden size={22} />
								<span>{text}</span>
							</li>
						))}
					</ul>
					<p className="mt-10">
						<span className="inline-flex items-center gap-2.5 rounded-full border border-zinc-600 px-6 py-2.5 text-base font-medium text-zinc-100 shadow-lg shadow-black/50">
							<span
								aria-hidden
								className="status-dot size-2 rounded-full bg-zinc-50"
							/>
							Coming soon to iPhone
						</span>
					</p>
				</div>
				<div className="md:order-first">
					<PhoneFrame />
				</div>
			</main>
			<Footer />
		</div>
	);
}
