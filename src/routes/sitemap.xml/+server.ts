import { site, nav } from '$lib/config/site';

export const prerender = true;

export function GET() {
	const urls = nav
		.map((n) => {
			const priority = n.href === '/' ? '1.0' : '0.8';
			return `	<url>
		<loc>${site.url}${n.href === '/' ? '' : n.href}</loc>
		<changefreq>weekly</changefreq>
		<priority>${priority}</priority>
	</url>`;
		})
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml' }
	});
}
