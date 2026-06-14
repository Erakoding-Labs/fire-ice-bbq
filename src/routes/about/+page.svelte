<script lang="ts">
	import { Flame, Leaf, Heart, Award } from 'lucide-svelte';
	import Seo from '$lib/components/Seo.svelte';
	import PageHero from '$lib/components/PageHero.svelte';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import CtaBanner from '$lib/components/sections/CtaBanner.svelte';
	import { reveal } from '$lib/actions/reveal';
	import { img, photos } from '$lib/data/images';

	const philosophy = [
		{
			icon: Flame,
			title: 'Fire, Patience, Post Oak',
			text: 'We smoke over local Texas post oak — never gas, never shortcuts. Some cuts ride the pit for 14 hours.'
		},
		{
			icon: Leaf,
			title: 'Premium Ingredients',
			text: 'Hand-selected briskets, scratch-made sides and a signature rub blended in-house. Quality you can taste.'
		},
		{
			icon: Heart,
			title: 'Community First',
			text: 'We’re a Brady family feeding our neighbors. Every plate is served with genuine Texas hospitality.'
		},
		{
			icon: Award,
			title: 'Earned, Not Rushed',
			text: 'A perfect smoke ring and bark can’t be faked. We do it the hard way because it’s the only way.'
		}
	];
</script>

<Seo
	title="About Us"
	path="/about"
	description="The story of Fire and Ice BBQ — our passion for authentic Texas barbecue, traditional smoking techniques, premium ingredients, and our community-focused pit house in Brady, Texas."
	image={photos.smokeGrill}
/>

<PageHero
	eyebrow="Our Story"
	title="Born From Fire & Tradition"
	subtitle="A Brady, Texas pit house built on smoke, patience, and an obsession with doing barbecue right."
	image={photos.smokeGrill}
/>

<!-- Story -->
<section class="bg-charcoal py-24">
	<div class="container-px mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
		<div use:reveal class="reveal-init relative">
			<div class="overflow-hidden rounded-3xl border border-ash/60">
				<img src={img(photos.grillFire, 900, 1000)} alt="Live fire in the BBQ pit" class="h-full w-full object-cover" />
			</div>
			<div
				class="absolute -bottom-6 -right-4 rounded-2xl border border-gold/40 bg-charcoal-light/90 p-5 backdrop-blur md:-right-6"
			>
				<p class="font-display text-4xl text-gradient-fire">14 hrs</p>
				<p class="text-xs uppercase tracking-widest text-cream-dim">Low & slow smoke</p>
			</div>
		</div>

		<div use:reveal={{ delay: 0.1 }} class="reveal-init">
			<Badge variant="fire">Est. in the heart of Texas</Badge>
			<h2 class="mt-4 font-display text-4xl leading-[0.95] sm:text-5xl">
				Real BBQ Takes <span class="text-gradient-fire">Time</span>
			</h2>
			<div class="mt-6 space-y-4 text-cream-dim">
				<p>
					Fire and Ice BBQ started with a simple belief: that great barbecue is a craft, not a
					commodity. It’s the patient art of fire and smoke, time and temperature — the kind of
					cooking you can’t hurry and shouldn’t.
				</p>
				<p>
					Every morning before the sun is up, our pit is already breathing post-oak smoke. We trim
					each brisket by hand, season it with our signature rub, and let the fire do the rest —
					tending it hour after hour until the bark turns deep mahogany and the meat surrenders at
					the touch of a fork.
				</p>
				<p>
					The name says it all: <span class="text-flame">fire</span> for the smoke and char that
					define true Texas barbecue, and <span class="text-ice">ice</span> for the cold sweet tea
					and warm welcome waiting when you walk through our door in Brady.
				</p>
			</div>
		</div>
	</div>
</section>

<!-- Philosophy -->
<section class="bg-black py-24">
	<div class="container-px mx-auto max-w-7xl">
		<SectionHeading
			eyebrow="Cooking Philosophy"
			title="How We Do It Right"
			subtitle="Four principles that guide every cut that leaves our pit."
		/>
		<div class="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
			{#each philosophy as p, i}
				{@const Icon = p.icon}
				<div
					use:reveal={{ delay: i * 0.1 }}
					class="reveal-init rounded-2xl border border-ash/60 bg-charcoal-light/50 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-ember/50"
				>
					<div class="grid h-13 w-13 place-items-center rounded-xl bg-gradient-to-br from-ember/20 to-blaze/10 p-3 text-flame ring-1 ring-ember/20">
						<Icon size={24} />
					</div>
					<h3 class="mt-5 font-heading text-lg font-semibold text-cream">{p.title}</h3>
					<p class="mt-2 text-sm leading-relaxed text-cream-dim">{p.text}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Pitmaster -->
<section class="bg-charcoal py-24">
	<div class="container-px mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
		<div use:reveal class="reveal-init order-2 lg:order-1">
			<Badge variant="gold">Meet The Pitmaster</Badge>
			<h2 class="mt-4 font-display text-4xl leading-[0.95] sm:text-5xl">The Keeper of the Flame</h2>
			<div class="mt-6 space-y-4 text-cream-dim">
				<p>
					Behind every great smoke is someone who refuses to leave the pit. Our pitmaster learned
					the craft the old-fashioned way — long nights, hard-won instinct, and a deep respect for
					the central Texas barbecue tradition.
				</p>
				<p>
					“Barbecue isn’t something you make,” they’ll tell you. “It’s something you tend. You
					read the smoke, you feel the fire, and you give it the time it asks for. Then you get out
					of the way and let the wood do the talking.”
				</p>
				<p>
					That dedication is in every slice of brisket and every rack of ribs we serve. Come taste
					what patience and a whole lot of post oak can do.
				</p>
			</div>
		</div>
		<div use:reveal={{ delay: 0.1 }} class="reveal-init order-1 overflow-hidden rounded-3xl border border-ash/60 lg:order-2">
			<img src={img(photos.pitmaster, 900, 800)} alt="The Fire and Ice BBQ pitmaster tending the smoker" class="h-full w-full object-cover" />
		</div>
	</div>
</section>

<CtaBanner />
