export type Review = {
	name: string;
	location: string;
	rating: number;
	quote: string;
	initials: string;
};

export const reviews: Review[] = [
	{
		name: 'Dale R.',
		location: 'Brady, TX',
		rating: 5,
		quote: 'Authentic Texas BBQ with incredible flavor. The brisket has the perfect smoke ring and the bark is unreal.',
		initials: 'DR'
	},
	{
		name: 'Marisol G.',
		location: 'San Angelo, TX',
		rating: 5,
		quote: 'Friendly service and perfectly smoked meats. We drove an hour and it was absolutely worth the trip.',
		initials: 'MG'
	},
	{
		name: 'Travis W.',
		location: 'Austin, TX',
		rating: 5,
		quote: 'A must-visit BBQ spot in Brady. The ribs fall right off the bone and the mac & cheese is the best I’ve had.',
		initials: 'TW'
	},
	{
		name: 'Brenda K.',
		location: 'Brady, TX',
		rating: 5,
		quote: 'Family friendly, generous portions, and a pitmaster who clearly loves the craft. This is our new Friday tradition.',
		initials: 'BK'
	},
	{
		name: 'Cody M.',
		location: 'Fredericksburg, TX',
		rating: 5,
		quote: 'The burnt ends sold out fast — now I understand why. Real-deal central Texas barbecue done right.',
		initials: 'CM'
	},
	{
		name: 'Hannah L.',
		location: 'Brady, TX',
		rating: 5,
		quote: 'Cozy spot, huge flavor. The jalapeño cheddar sausage and banana pudding are can’t-miss. Five stars all day.',
		initials: 'HL'
	}
];

export const reviewStats = [
	{ label: 'Overall Rating', value: '5.0' },
	{ label: 'Five-Star Reviews', value: '98%' },
	{ label: 'Happy Guests', value: '10k+' },
	{ label: 'Years Smoking', value: 'Since ’19' }
];
