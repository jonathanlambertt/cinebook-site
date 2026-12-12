import { APP_STORE_URL } from "../links.ts";

type AppStoreBadgeProps = {
	className?: string;
};

/**
 * Apple's "Download on the App Store" badge, linking to Cinebook there. The
 * artwork is Apple's own, unmodified (public/app-store-badge.svg, from Apple's
 * marketing tools at toolbox.marketingtools.apple.com): Apple's guidelines
 * forbid changing it, its gray border included, and ask for the black badge
 * and a height of at least 40px on screen.
 */
export function AppStoreBadge({ className = "" }: AppStoreBadgeProps) {
	return (
		<a
			href={APP_STORE_URL}
			className={`inline-block rounded-[0.6rem] transition-opacity hover:opacity-80 focus-visible:opacity-80 ${className}`}
		>
			<img
				src="/app-store-badge.svg"
				width={120}
				height={40}
				alt="Download on the App Store"
				className="h-14 w-auto"
			/>
		</a>
	);
}
