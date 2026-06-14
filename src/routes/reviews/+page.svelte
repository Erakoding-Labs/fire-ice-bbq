<script lang="ts">
	import { Quote, Star, BadgeCheck, ShieldCheck } from 'lucide-svelte';
	import Seo from '$lib/components/Seo.svelte';
	import PageHero from '$lib/components/PageHero.svelte';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import Stars from '$lib/components/ui/Stars.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import CtaBanner from '$lib/components/sections/CtaBanner.svelte';
	import { reveal } from '$lib/actions/reveal';
	import { reviews, reviewStats } from '$lib/data/reviews';
	import { site } from '$lib/config/site';
	import { photos } from '$lib/data/images';
</script>

<Seo
	title="Reviews"
	path="/reviews"
	description="Read what guests say about Fire and Ice BBQ in Brady, Texas — rated 5.0 stars for authentic flavor, perfectly smoked meats and friendly service."
	image={photos.brisketSlice}
/>

<PageHero
	eyebrow="5.0 ★ Rated"
	title="Loved By Texas"
	subtitle="Real words from real guests. Here’s why folks keep coming back to the pit."
	image={photos.brisketSlice}
/>

<!-- Rating summary + stats -->
<section class="bg-charcoal py-24">
	<div class="container-px mx-auto max-w-7xl">
		<div use:reveal class="reveal-init mx-auto max-w-md rounded-3xl border border-gold/30 bg-gradient-to-b from-charcoal-light/80 to-charcoal p-10 text-center">
			<p class="font-display text-7xl text-gradient-fire">{site.rating.toFixed(1)}</p>
			<Stars rating={5} size={24} class="mt-3 justify-center" />
			<p class="mt-3 text-cream-dim">Based on {site.reviewCount}+ guest reviews</p>
		</div>

		<div class="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
			{#each reviewStats as stat, i}
				<div
					use:reveal={{ delay: i * 0.08 }}
					class="reveal-init rounded-2xl border border-ash/60 bg-charcoal-light/50 p-6 text-center"
				>
					<p class="font-display text-4xl text-cream">{stat.value}</p>
					<p class="mt-1 text-xs uppercase tracking-widest text-cream-dim">{stat.label}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Review cards -->
<section class="bg-black py-24">
	<div class="container-px mx-auto max-w-7xl">
		<SectionHeading eyebrow="Guest Reviews" title="Straight From The Table" />
		<div class="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each reviews as review, i}
				<figure
					use:reveal={{ delay: (i % 3) * 0.1 }}
					class="reveal-init flex flex-col rounded-2xl border border-ash/60 bg-charcoal-light/50 p-7 transition-all duration-500 hover:border-ember/50"
				>
					<div class="flex items-center justify-between">
						<Quote size={32} class="text-ember/40" />
						<Stars rating={review.rating} />
					</div>
					<blockquote class="mt-4 flex-1 leading-relaxed text-cream">“{review.quote}”</blockquote>
					<figcaption class="mt-6 flex items-center gap-3 border-t border-ash/60 pt-5">
						<span class="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-ember to-blaze font-heading font-semibold text-cream">
							{review.initials}
						</span>
						<span>
							<span class="flex items-center gap-1.5 font-heading font-semibold text-cream">
								{review.name}
								<BadgeCheck size={15} class="text-ice" />
							</span>
							<span class="block text-xs text-cream-dim">{review.location}</span>
						</span>
					</figcaption>
				</figure>
			{/each}
		</div>
	</div>
</section>

<!-- Trust -->
<section class="bg-charcoal py-20">
	<div use:reveal class="reveal-init container-px mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
		<div class="grid h-14 w-14 place-items-center rounded-full bg-ice/10 text-ice ring-1 ring-ice/30">
			<ShieldCheck size={26} />
		</div>
		<Badge variant="outline">Verified Local Favorite</Badge>
		<h2 class="font-display text-3xl sm:text-4xl">A Reputation Earned One Plate At A Time</h2>
		<p class="text-cream-dim">
			Every review reflects a real visit to our Brady pit house. We’re grateful for every guest
			who’s pulled up a chair — and we’d love to earn your five stars next.
		</p>
		<div class="mt-2 flex items-center gap-1">
			{#each Array(5) as _}<Star size={20} class="fill-gold text-gold" />{/each}
		</div>
	</div>
</section>

<CtaBanner />
