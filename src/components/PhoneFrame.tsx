/**
 * An iPhone drawn in CSS around a screenshot. Sizes are in `cqw`, a percentage
 * of the container's width, so the bezel, corners and Dynamic Island keep their
 * proportions at any width.
 */
export function PhoneFrame() {
	return (
		<div className="@container mx-auto w-full max-w-72 sm:max-w-80">
			<div className="rounded-[14cqw] bg-zinc-900 p-[2.6cqw] shadow-2xl shadow-zinc-900/30 ring-1 ring-zinc-700 dark:shadow-black/60">
				<div className="relative overflow-hidden rounded-[11.4cqw] bg-black">
					<img
						src="/screenshot.webp"
						width={800}
						height={1734}
						alt="Cinebook's Search screen, showing a grid of this week's popular movie posters"
						className="block aspect-[1290/2796] h-auto w-full"
					/>
					<div
						aria-hidden
						className="absolute top-[2.4cqw] left-1/2 aspect-[125/37] w-[27cqw] -translate-x-1/2 rounded-full bg-black"
					/>
				</div>
			</div>
		</div>
	);
}
