// Small text and formatting helpers shared by the data scripts, the pages and the Svelte islands.
// Nothing here imports the generated data, so the islands can use it without bundling src/data.

// Lowercase with accents dropped: "Amélie" -> "amelie".
export function fold(s: string) {
	return s
		.normalize('NFKD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase();
}

// URL slugs for films, episodes and people. Changing this renames pages (see scripts/lib/redirects.ts).
export function slugify(s: string) {
	return (
		fold(s)
			// Letters NFKD doesn't split into a base letter and an accent: Æon Flux, Øresund.
			.replace(/æ/g, 'ae')
			.replace(/œ/g, 'oe')
			.replace(/ø/g, 'o')
			.replace(/ß/g, 'ss')
			.replace(/ł/g, 'l')
			.replace(/[đð]/g, 'd')
			.replace(/þ/g, 'th')
			.replace(/&/g, ' and ')
			.replace(/['’]/g, '')
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/^-+|-+$/g, '')
	);
}

// Full, half and empty stars on the host's scale. The show occasionally gives 6 out of 5, which
// shows as a sixth full star.
export function starCounts(score: number, outOf: number) {
	const full = Math.floor(Math.min(score, outOf));
	const half = score % 1 >= 0.5 && score < outOf;
	return { on: full + Math.max(0, Math.floor(score - outOf)), half, off: Math.max(0, outOf - full - (half ? 1 : 0)) };
}

const dateFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
// "2025-12-10" -> "Dec 10, 2025"; approx adds "c.".
export function formatDate(iso: string, approx = false) {
	return (approx ? 'c. ' : '') + dateFormat.format(new Date(iso + 'T00:00:00Z'));
}
