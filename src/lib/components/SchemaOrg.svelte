<script lang="ts">
	import { site } from '$lib/config/site';

	const hoursMap: Record<string, string> = {
		Monday: 'Mo',
		Tuesday: 'Tu',
		Wednesday: 'We',
		Thursday: 'Th',
		Friday: 'Fr',
		Saturday: 'Sa',
		Sunday: 'Su'
	};

	const openingHours = site.hours
		.filter((h) => h.open !== 'Closed')
		.map((h) => {
			const [open, close] = h.open.split('–').map((s) => s.trim());
			const to24 = (t: string) => {
				const m = t.match(/(\d+):(\d+)\s*(AM|PM)/i);
				if (!m) return '00:00';
				let hr = parseInt(m[1], 10);
				const min = m[2];
				const ap = m[3].toUpperCase();
				if (ap === 'PM' && hr !== 12) hr += 12;
				if (ap === 'AM' && hr === 12) hr = 0;
				return `${String(hr).padStart(2, '0')}:${min}`;
			};
			return {
				'@type': 'OpeningHoursSpecification',
				dayOfWeek: hoursMap[h.day],
				opens: to24(open),
				closes: to24(close)
			};
		});

	const schema = {
		'@context': 'https://schema.org',
		'@type': 'BarbecueRestaurant',
		'@id': `${site.url}/#restaurant`,
		name: site.name,
		description: site.description,
		url: site.url,
		telephone: site.phone,
		image: `${site.url}${site.ogImage}`,
		servesCuisine: ['Barbecue', 'American', 'Texas BBQ'],
		priceRange: site.priceRange,
		address: {
			'@type': 'PostalAddress',
			streetAddress: site.address.street,
			addressLocality: site.address.city,
			addressRegion: site.address.state,
			postalCode: site.address.zip,
			addressCountry: site.address.country
		},
		geo: {
			'@type': 'GeoCoordinates',
			latitude: site.geo.lat,
			longitude: site.geo.lng
		},
		aggregateRating: {
			'@type': 'AggregateRating',
			ratingValue: site.rating,
			reviewCount: site.reviewCount,
			bestRating: 5
		},
		openingHoursSpecification: openingHours,
		menu: `${site.url}/menu`,
		acceptsReservations: false,
		hasMenu: `${site.url}/menu`,
		sameAs: [site.social.facebook]
	};

	const json = JSON.stringify(schema);
</script>

<svelte:head>
	{@html `<script type="application/ld+json">${json}</` + `script>`}
</svelte:head>
