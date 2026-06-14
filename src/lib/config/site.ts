/** Central business + SEO configuration for FIRE AND ICE BBQ. */

export const site = {
	name: 'Fire and Ice BBQ',
	legalName: 'Fire and Ice BBQ',
	tagline: 'Authentic Texas BBQ. Slow Smoked Perfection.',
	description:
		'Fire and Ice BBQ in Brady, Texas — authentic slow-smoked brisket, ribs, pulled pork & sausage. Premium quality meats, family-friendly dining, and true local Texas flavor. Dine-in & takeout.',
	url: 'https://fireandicebbq.com',
	// Default share image (place a real 1200x630 image at static/og-image.jpg for production).
	ogImage: '/og-image.jpg',
	rating: 5.0,
	reviewCount: 87,
	priceRange: '$$',
	phone: '+1 325-240-9887',
	phoneHref: 'tel:+13252409887',
	email: 'hello@fireandicebbq.com',
	address: {
		street: '506 W Commerce St',
		city: 'Brady',
		state: 'TX',
		zip: '76825',
		country: 'US',
		full: '506 W Commerce St, Brady, TX 76825, United States'
	},
	geo: {
		lat: 31.1349,
		lng: -99.3351
	},
	mapsEmbed:
		'https://www.google.com/maps?q=506+W+Commerce+St,+Brady,+TX+76825&output=embed',
	mapsLink: 'https://www.google.com/maps/search/?api=1&query=506+W+Commerce+St,+Brady,+TX+76825',
	social: {
		facebook: 'https://www.facebook.com/'
	},
	hours: [
		{ day: 'Monday', open: 'Closed' },
		{ day: 'Tuesday', open: '11:00 AM – 8:00 PM' },
		{ day: 'Wednesday', open: '11:00 AM – 8:00 PM' },
		{ day: 'Thursday', open: '11:00 AM – 8:00 PM' },
		{ day: 'Friday', open: '11:00 AM – 9:00 PM' },
		{ day: 'Saturday', open: '11:00 AM – 9:00 PM' },
		{ day: 'Sunday', open: '11:00 AM – 4:00 PM' }
	],
	features: { dineIn: true, takeout: true }
} as const;

export const nav = [
	{ label: 'Home', href: '/' },
	{ label: 'About', href: '/about' },
	{ label: 'Menu', href: '/menu' },
	{ label: 'Reviews', href: '/reviews' },
	{ label: 'Gallery', href: '/gallery' },
	{ label: 'Contact', href: '/contact' }
] as const;
