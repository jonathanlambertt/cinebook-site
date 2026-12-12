import { Wordmark } from "./Wordmark.tsx";

// iOS's app icon mask on a 1000×1000 square: Apple's continuous corner, with a
// radius of 22.37% of the side. CSS's border-radius only draws circular ones.
const ICON_SHAPE =
	"M341.96 0H658.04C756.5 0 805.74 0 850.14 14.65L858.73 16.76C916.6 37.82 962.18 83.4 983.24 141.27L985.35 149.86C1000 194.26 1000 243.5 1000 341.96V658.04C1000 756.5 1000 805.74 985.35 850.14L983.24 858.73C962.18 916.6 916.6 962.18 858.73 983.24L850.14 985.35C805.74 1000 756.5 1000 658.04 1000H341.96C243.5 1000 194.26 1000 149.86 985.35L141.27 983.24C83.4 962.18 37.82 916.6 16.76 858.73L14.65 850.14C0 805.74 0 756.5 0 658.04V341.96C0 243.5 0 194.26 14.65 149.86L16.76 141.27C37.82 83.4 83.4 37.82 141.27 16.76L149.86 14.65C194.26 0 243.5 0 341.96 0Z";

type LogoProps = {
	/** The wordmark's height in pixels. The icon is sized to match. */
	height: number;
	className?: string;
};

/**
 * The app icon beside the wordmark. Use it once per page: the icon's clip path
 * has a fixed id.
 */
export function Logo({ height, className = "" }: LogoProps) {
	const iconSize = Math.round((height * 4) / 3);

	return (
		<span className={`inline-flex items-center gap-3 ${className}`}>
			<svg
				aria-hidden="true"
				width={iconSize}
				height={iconSize}
				viewBox="0 0 1000 1000"
				className="shrink-0"
			>
				<clipPath id="app-icon-shape">
					<path d={ICON_SHAPE} />
				</clipPath>
				<g clipPath="url(#app-icon-shape)">
					<image href="/favicon.png" width="1000" height="1000" />
					{/* A faint edge, since the icon is nearly as dark as the page. Half
					of the stroke is clipped away, which leaves 1px. */}
					<path
						d={ICON_SHAPE}
						fill="none"
						stroke="white"
						strokeOpacity="0.15"
						strokeWidth="2"
						vectorEffect="non-scaling-stroke"
					/>
				</g>
			</svg>
			<Wordmark height={height} />
		</span>
	);
}
