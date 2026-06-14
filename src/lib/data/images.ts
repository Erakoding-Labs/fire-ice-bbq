/**
 * Centralised image references. Uses Unsplash (royalty-free) so the site
 * looks production-ready out of the box. Swap these for local optimised
 * assets in `static/` before launch for best Core Web Vitals.
 */
const U = 'https://images.unsplash.com';

/** Build a sized, optimised Unsplash URL. */
export function img(id: string, w = 1200, h?: number): string {
	const crop = h ? `&h=${h}&fit=crop` : '&fit=max';
	return `${U}/${id}?auto=format&q=78&w=${w}${crop}`;
}

export const photos = {
	heroBrisket: 'photo-1558030006-450675393462',
	smokeGrill: 'photo-1529193591184-b1d58069ecdd',
	brisketSlice: 'photo-1544025162-d76694265947',
	ribs: 'photo-1607116176140-3e0e0a8b4a7e',
	pulledPork: 'photo-1606728035253-49e8a23146de',
	sausage: 'photo-1432139555190-58524dae6a55',
	sandwich: 'photo-1568901346375-23c9450c58cd',
	platter: 'photo-1555939594-58d7cb561ad1',
	sides: 'photo-1551782450-a2132b4ba21d',
	dessert: 'photo-1551024601-bec78aea704b',
	drinks: 'photo-1437418747212-8d9709afab22',
	grillFire: 'photo-1555992336-03a23c7b20ee',
	pitmaster: 'photo-1577219491135-ce391730fb2c',
	interior: 'photo-1414235077428-338989a2e8c0',
	woodPile: 'photo-1605000797499-95a51c5269ae',
	cornbread: 'photo-1601050690597-df0568f70950',
	mac: 'photo-1543339494-b4cd4f7ba686',
	beans: 'photo-1564093497595-593b96d80180',
	pork: 'photo-1602030638412-bb8dcc0bc8b0',
	closeupMeat: 'photo-1529193591184-b1d58069ecdd'
} as const;
