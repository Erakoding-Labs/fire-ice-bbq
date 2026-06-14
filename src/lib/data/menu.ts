import { photos } from './images';

export type MenuItem = {
	name: string;
	description: string;
	price: string;
	image: string;
	signature?: boolean;
};

export type MenuCategory = {
	id: string;
	name: string;
	blurb: string;
	items: MenuItem[];
};

export const menu: MenuCategory[] = [
	{
		id: 'bbq-plates',
		name: 'BBQ Plates',
		blurb: 'Built-to-order plates with two sides and Texas toast.',
		items: [
			{
				name: 'The Pitmaster Plate',
				description:
					'Your choice of two meats, two house sides, pickles, onions and Texas toast.',
				price: '$21',
				image: photos.platter,
				signature: true
			},
			{
				name: 'Three-Meat Trail Plate',
				description: 'Brisket, ribs and sausage piled high with two sides of your choosing.',
				price: '$27',
				image: photos.platter
			},
			{
				name: 'Single Meat Plate',
				description: 'One smoked meat, two sides and Texas toast. Simple and satisfying.',
				price: '$16',
				image: photos.brisketSlice
			}
		]
	},
	{
		id: 'smoked-brisket',
		name: 'Smoked Brisket',
		blurb: 'Post-oak smoked up to 14 hours. Sliced to order.',
		items: [
			{
				name: 'Lean Brisket',
				description: 'Tender hand-sliced lean brisket with a deep smoke ring and peppery bark.',
				price: '$13 / ½ lb',
				image: photos.brisketSlice,
				signature: true
			},
			{
				name: 'Moist (Fatty) Brisket',
				description: 'Rich, buttery point-cut brisket that melts the moment it hits your fork.',
				price: '$14 / ½ lb',
				image: photos.closeupMeat,
				signature: true
			},
			{
				name: 'Burnt Ends',
				description: 'Caramelized, candied cubes of brisket point glazed in our house sauce.',
				price: '$15',
				image: photos.smokeGrill
			}
		]
	},
	{
		id: 'pork-ribs',
		name: 'Pork Ribs',
		blurb: 'St. Louis-cut spare ribs, smoked until they bend but don’t fall apart.',
		items: [
			{
				name: 'Half Rack Spare Ribs',
				description: 'Six bones of glossy, smoke-kissed pork ribs with a sweet-heat rub.',
				price: '$17',
				image: photos.ribs,
				signature: true
			},
			{
				name: 'Full Rack Spare Ribs',
				description: 'A full rack for the serious appetite — perfect to share (or not).',
				price: '$30',
				image: photos.ribs
			}
		]
	},
	{
		id: 'pulled-pork',
		name: 'Pulled Pork',
		blurb: 'Boston butt smoked overnight and pulled by hand.',
		items: [
			{
				name: 'Pulled Pork (½ lb)',
				description: 'Juicy, hand-pulled pork shoulder with crispy bark mixed throughout.',
				price: '$11',
				image: photos.pulledPork,
				signature: true
			},
			{
				name: 'Loaded Pork Bowl',
				description: 'Pulled pork over beans, topped with slaw, pickles and a drizzle of sauce.',
				price: '$13',
				image: photos.pork
			}
		]
	},
	{
		id: 'sausage',
		name: 'Sausage',
		blurb: 'Coarse-ground Hill Country links with a satisfying snap.',
		items: [
			{
				name: 'Original Beef Sausage',
				description: 'Snappy, peppery beef sausage smoked alongside the brisket.',
				price: '$9',
				image: photos.sausage,
				signature: true
			},
			{
				name: 'Jalapeño Cheddar Sausage',
				description: 'Beef sausage studded with sharp cheddar and fresh jalapeño.',
				price: '$10',
				image: photos.sausage
			}
		]
	},
	{
		id: 'sandwiches',
		name: 'Sandwiches',
		blurb: 'Piled-high on a toasted brioche bun.',
		items: [
			{
				name: 'Chopped Brisket Sandwich',
				description: 'Chopped brisket tossed in sauce, topped with pickles and onions.',
				price: '$12',
				image: photos.sandwich,
				signature: true
			},
			{
				name: 'Pulled Pork Sandwich',
				description: 'Hand-pulled pork piled high with tangy slaw on a toasted bun.',
				price: '$11',
				image: photos.sandwich
			},
			{
				name: 'The Fire & Ice Stack',
				description: 'Brisket, sausage and slaw with hot sauce and cool ranch on a brioche bun.',
				price: '$14',
				image: photos.sandwich,
				signature: true
			}
		]
	},
	{
		id: 'family-meals',
		name: 'Family Meals',
		blurb: 'Feed the whole crew — feeds 4 to 6 hungry Texans.',
		items: [
			{
				name: 'Backyard Feast',
				description: '2 lbs of mixed meats, four pint sides, Texas toast and sauces.',
				price: '$69',
				image: photos.platter,
				signature: true
			},
			{
				name: 'Big Pit Bundle',
				description: '3 lbs of meat, six pint sides, a dozen rolls and a gallon of sweet tea.',
				price: '$99',
				image: photos.platter
			}
		]
	},
	{
		id: 'sides',
		name: 'Sides',
		blurb: 'Made-from-scratch fixings, daily.',
		items: [
			{
				name: 'Smoked Mac & Cheese',
				description: 'Creamy three-cheese mac finished in the smoker for extra depth.',
				price: '$5',
				image: photos.mac,
				signature: true
			},
			{
				name: 'Pit Beans',
				description: 'Slow-cooked beans simmered with burnt ends and brown sugar.',
				price: '$4',
				image: photos.beans
			},
			{
				name: 'Jalapeño Cornbread',
				description: 'Sweet, buttery cornbread with a gentle jalapeño kick.',
				price: '$4',
				image: photos.cornbread
			},
			{
				name: 'Creamy Coleslaw',
				description: 'Cool, crisp slaw — the perfect counterpoint to smoky meat.',
				price: '$4',
				image: photos.sides
			}
		]
	},
	{
		id: 'desserts',
		name: 'Desserts',
		blurb: 'Save room — homemade and worth it.',
		items: [
			{
				name: 'Banana Pudding',
				description: 'Classic Southern banana pudding layered with vanilla wafers.',
				price: '$5',
				image: photos.dessert,
				signature: true
			},
			{
				name: 'Peach Cobbler',
				description: 'Warm Texas peach cobbler with a buttery crust and a scoop of ice cream.',
				price: '$6',
				image: photos.dessert
			}
		]
	},
	{
		id: 'drinks',
		name: 'Drinks',
		blurb: 'Ice-cold and bottomless.',
		items: [
			{
				name: 'House Sweet Tea',
				description: 'Brewed fresh daily — the official drink of a Texas BBQ joint.',
				price: '$3',
				image: photos.drinks
			},
			{
				name: 'Fountain Sodas',
				description: 'Free refills on all your favorites while you dine in.',
				price: '$3',
				image: photos.drinks
			}
		]
	}
];

/** Curated highlights for the home page "Featured Menu" section. */
export const featuredMenu: MenuItem[] = [
	menu[1].items[0], // Lean Brisket
	menu[2].items[0], // Half Rack Ribs
	menu[3].items[0], // Pulled Pork
	menu[4].items[0], // Beef Sausage
	menu[5].items[0], // Chopped Brisket Sandwich
	menu[0].items[0] // Pitmaster Plate
];
