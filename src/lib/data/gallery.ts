import { photos } from './images';

export type GalleryItem = {
	id: string;
	src: string;
	alt: string;
	/** Masonry span hint. */
	span: 'tall' | 'wide' | 'normal';
};

export const gallery: GalleryItem[] = [
	{ id: 'brisket', src: photos.brisketSlice, alt: 'Hand-sliced smoked brisket with a deep smoke ring', span: 'tall' },
	{ id: 'ribs', src: photos.ribs, alt: 'Glossy smoked pork ribs fresh off the pit', span: 'normal' },
	{ id: 'fire', src: photos.grillFire, alt: 'Live fire and flames in the BBQ pit', span: 'wide' },
	{ id: 'sausage', src: photos.sausage, alt: 'Coarse-ground Texas sausage links', span: 'normal' },
	{ id: 'pulled', src: photos.pulledPork, alt: 'Hand-pulled smoked pork shoulder', span: 'normal' },
	{ id: 'platter', src: photos.platter, alt: 'Loaded BBQ platter with multiple meats and sides', span: 'tall' },
	{ id: 'interior', src: photos.interior, alt: 'Warm, rustic restaurant dining atmosphere', span: 'wide' },
	{ id: 'smoke', src: photos.smokeGrill, alt: 'Meat smoking over post oak wood', span: 'normal' },
	{ id: 'sandwich', src: photos.sandwich, alt: 'Chopped brisket sandwich on a toasted bun', span: 'normal' },
	{ id: 'wood', src: photos.woodPile, alt: 'Stacked post oak firewood for the smoker', span: 'normal' },
	{ id: 'pitmaster', src: photos.pitmaster, alt: 'Pitmaster tending the smoker', span: 'tall' },
	{ id: 'mac', src: photos.mac, alt: 'Smoked mac and cheese side dish', span: 'normal' }
];
