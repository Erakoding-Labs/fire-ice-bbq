<script lang="ts">
	import { onMount } from 'svelte';
	import { ChevronDown, UtensilsCrossed, ShoppingBag, Star } from 'lucide-svelte';
	import { parallax } from '$lib/actions/parallax';
	import { img, photos } from '$lib/data/images';
	import { site } from '$lib/config/site';
	import Button from '$lib/components/ui/Button.svelte';
	import EmberField from '$lib/components/effects/EmberField.svelte';

	let mounted = $state(false);
	onMount(() => (mounted = true));

	const lines = ['Authentic Texas BBQ.', 'Slow Smoked Perfection.'];
</script>

<section class="relative flex min-h-dvh items-center overflow-hidden">
	<!-- Parallax background -->
	<div class="absolute inset-0 scale-110" use:parallax={{ speed: 0.18 }}>
		<img
			src={img(photos.heroBrisket, 1920, 1280)}
			alt="Smoked Texas brisket fresh off the pit"
			fetchpriority="high"
			class="h-full w-full object-cover"
		/>
	</div>

	<!-- Overlays -->
	<div class="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/55 to-charcoal"></div>
	<div class="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent"></div>
	<div
		class="absolute inset-0 opacity-40 mix-blend-screen motion-safe:animate-smoke"
		style="background: radial-gradient(60% 40% at 50% 100%, rgba(255,90,31,0.25), transparent)"
	></div>
	<EmberField count={30} />

	<!-- Content -->
	<div class="container-px relative z-10 mx-auto w-full max-w-7xl">
		<div class="max-w-3xl">
			<div
				class="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-black/40 px-4 py-1.5 backdrop-blur transition-all duration-700 {mounted
					? 'translate-y-0 opacity-100'
					: 'translate-y-4 opacity-0'}"
			>
				<div class="flex">
					{#each Array(5) as _}<Star size={14} class="fill-gold text-gold" />{/each}
				</div>
				<span class="text-xs font-semibold uppercase tracking-widest text-cream">
					{site.rating.toFixed(1)} Rated · Brady, Texas
				</span>
			</div>

			<h1 class="font-display text-5xl leading-[0.92] sm:text-7xl lg:text-8xl">
				{#each lines as line, i}
					<span
						class="block transition-all duration-700 {i === 1 ? 'text-gradient-fire' : 'text-cream'} {mounted
							? 'translate-y-0 opacity-100'
							: 'translate-y-6 opacity-0'}"
						style="transition-delay: {120 + i * 120}ms"
					>
						{line}
					</span>
				{/each}
			</h1>

			<p
				class="mt-6 max-w-xl text-lg leading-relaxed text-cream-dim transition-all duration-700 {mounted
					? 'translate-y-0 opacity-100'
					: 'translate-y-6 opacity-0'}"
				style="transition-delay: 380ms"
			>
				Premium hand-selected meats, smoked low and slow over Texas post oak. From
				melt-in-your-mouth brisket to fall-off-the-bone ribs — this is barbecue the way it’s
				meant to be.
			</p>

			<div
				class="mt-9 flex flex-wrap gap-4 transition-all duration-700 {mounted
					? 'translate-y-0 opacity-100'
					: 'translate-y-6 opacity-0'}"
				style="transition-delay: 500ms"
			>
				<Button href="/menu" size="lg">
					<UtensilsCrossed size={18} /> View Menu
				</Button>
				<Button href="/contact" size="lg" variant="outline">
					<ShoppingBag size={18} /> Order Takeout
				</Button>
			</div>
		</div>
	</div>

	<!-- Scroll cue -->
	<div class="absolute inset-x-0 bottom-8 flex justify-center">
		<div class="flex flex-col items-center gap-1 text-cream-dim motion-safe:animate-bounce">
			<span class="text-[0.65rem] uppercase tracking-[0.3em]">Scroll</span>
			<ChevronDown size={18} />
		</div>
	</div>
</section>
