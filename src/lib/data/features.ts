import { Flame, Beef, Users, MapPin, type Icon } from 'lucide-svelte';

export type Feature = {
	icon: typeof Icon;
	title: string;
	description: string;
};

export const features: Feature[] = [
	{
		icon: Flame,
		title: 'Slow Smoked Daily',
		description:
			'Every cut is smoked low-and-slow over Texas post oak for up to 14 hours — never rushed, never shortcut.'
	},
	{
		icon: Beef,
		title: 'Premium Quality Meats',
		description:
			'Hand-selected briskets, ribs and sausage trimmed in-house and seasoned with our signature dry rub.'
	},
	{
		icon: Users,
		title: 'Family Friendly Dining',
		description:
			'A warm, welcoming pit-house where neighbors become regulars and every plate feels like home.'
	},
	{
		icon: MapPin,
		title: 'Local Texas Flavor',
		description:
			'Proudly serving the heart of Brady, Texas with authentic Hill Country barbecue traditions.'
	}
];
