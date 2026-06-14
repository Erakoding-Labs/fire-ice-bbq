<script lang="ts">
	import { site } from '$lib/config/site';

	type Props = {
		title?: string;
		description?: string;
		path?: string;
		image?: string;
		type?: string;
	};

	let {
		title,
		description = site.description,
		path = '/',
		image = site.ogImage,
		type = 'website'
	}: Props = $props();

	const fullTitle = $derived(
		title ? `${title} | ${site.name}` : `${site.name} — ${site.tagline}`
	);
	const canonical = $derived(`${site.url}${path}`);
	const absImage = $derived(image.startsWith('http') ? image : `${site.url}${image}`);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />

	<!-- Open Graph -->
	<meta property="og:type" content={type} />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={absImage} />
	<meta property="og:locale" content="en_US" />

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={absImage} />

	<meta name="robots" content="index, follow" />
	<meta name="geo.region" content="US-TX" />
	<meta name="geo.placename" content="Brady, Texas" />
</svelte:head>
