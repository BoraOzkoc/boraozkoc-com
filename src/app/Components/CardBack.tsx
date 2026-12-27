export default function CardBack() {
	return (
		<svg viewBox="0 0 90 120" className="h-full w-full" aria-hidden="true">
			<rect width="90" height="120" className="fill-card" />
			<g className="fill-hero">
				<circle className="umlaut" cx="34" cy="34" r="7" />
				<circle className="umlaut" cx="56" cy="34" r="7" />
			</g>
			<circle cx="45" cy="70" r="18" fill="none" strokeWidth="13" className="stroke-hero" />
		</svg>
	);
}
