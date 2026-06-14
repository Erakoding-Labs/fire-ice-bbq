<script lang="ts">
	import { Flame } from 'lucide-svelte';
	import Seo from '$lib/components/Seo.svelte';
	import PageHero from '$lib/components/PageHero.svelte';
	import MenuCard from '$lib/components/MenuCard.svelte';
	import CtaBanner from '$lib/components/sections/CtaBanner.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import { reveal } from '$lib/actions/reveal';
	import { menu } from '$lib/data/menu';
	import { photos } from '$lib/data/images';

	let active = $state(menu[0].id);

	function go(id: string) {
		active = id;
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}
</script>

<Seo
	title="Menu"
	path="/menu"
	description="Explore the Fire and Ice BBQ menu — smoked brisket, pork ribs, pulled pork, Texas sausage, BBQ sandwiches, family meals, scratch-made sides, desserts and drinks. Dine-in or takeout in Brady, TX."
	image={photos.platter}
/>

<PageHero
	eyebrow="The Full Spread"
	title="Our Menu"
	subtitle="Smoked fresh daily over Texas post oak. Prices are honest, portions are generous."
	image={photos.platter}
/>

<!-- Sticky category nav -->
<nav class="sticky top-16 z-30 border-y border-ash/60 bg-charcoal/90 backdrop-blur-lg md:top-20">
	<div class="container-px mx-auto max-w-7xl">
		<ul class="flex gap-2 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
			{#each menu as cat}
				<li>
					<button
						onclick={() => go(cat.id)}
						class="whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium uppercase tracking-wide transition-colors {active ===
						cat.id
							? 'border-ember bg-ember/15 text-flame'
							: 'border-ash text-cream-dim hover:border-ember/50 hover:text-cream'}"
					>
						{cat.name}
					</button>
				</li>
			{/each}
		</ul>
	</div>
</nav>

<!-- Categories -->
<div class="bg-charcoal">
	{#each menu as cat, ci}
		<section id={cat.id} class="scroll-mt-32 border-b border-ash/40 py-20 last:border-0 {ci % 2 ? 'bg-black' : 'bg-charcoal'}">
			<div class="container-px mx-auto max-w-7xl">
				<div use:reveal class="reveal-init flex flex-col gap-2">
					<Badge variant="fire"><Flame size={12} /> {String(ci + 1).padStart(2, '0')}</Badge>
					<h2 class="mt-2 font-display text-4xl sm:text-5xl">{cat.name}</h2>
					<p class="max-w-2xl text-cream-dim">{cat.blurb}</p>
				</div>

				<div class="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
					{#each cat.items as item, i}
						<MenuCard {item} delay={(i % 3) * 0.08} />
					{/each}
				</div>
			</div>
		</section>
	{/each}
</div>

<CtaBanner />
