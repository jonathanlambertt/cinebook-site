// The movie screens crossfade in over the Search screenshot only while this is
// on. Off for now, so the phone shows just Search and the extra images aren't
// even loaded.
const CYCLE_SCREENS = false;

// Shown after the Search screenshot, in this order. A third screen needs a
// `.phone-slide-3` and a retimed loop in styles.css.
const SLIDES = [
	{
		src: "/movie-detail-1.webp",
		alt: "Cinebook's movie screen for Godzilla Minus Zero, with buttons to log, rate and add it to a watchlist",
	},
	{
		src: "/movie-detail-2.webp",
		alt: "Cinebook's movie screen for Dune: Part Three, in the app's light theme",
	},
] as const;

/**
 * An iPhone drawn in CSS around a screenshot. Sizes are in `cqw`, a percentage
 * of the container's width, so the bezel, corners and Dynamic Island keep their
 * proportions at any width. The Search screenshot sits in the flow and sizes the
 * screen; two movie screens are stacked over it and fade in and out in turn
 * (`.phone-slide` in styles.css). The movie screens are cropped to the
 * Search screenshot's aspect ratio.
 */
export function PhoneFrame() {
	return (
		<div className="@container mx-auto w-full max-w-72 sm:max-w-80 md:max-w-[max(14rem,min(20rem,calc((100dvh-13rem)/2.113)))]">
			<div className="rounded-[14cqw] bg-zinc-900 p-[2.6cqw] shadow-2xl shadow-black/60 ring-1 ring-zinc-700">
				<div className="relative overflow-hidden rounded-[11.4cqw] bg-black">
					<img
						src="/screenshot.webp"
						width={800}
						height={1740}
						alt="Cinebook's Search screen, showing a grid of this week's popular movie posters"
						className="block aspect-[1206/2622] h-auto w-full"
					/>
					{CYCLE_SCREENS &&
						SLIDES.map(({ src, alt }, i) => (
							<img
								key={src}
								src={src}
								width={800}
								height={1734}
								alt={alt}
								className={`phone-slide phone-slide-${i + 1} absolute inset-0 size-full object-cover`}
							/>
						))}
					<div
						aria-hidden
						className="absolute top-[2.4cqw] left-1/2 aspect-[125/37] w-[27cqw] -translate-x-1/2 rounded-full bg-black"
					/>
				</div>
			</div>
		</div>
	);
}
