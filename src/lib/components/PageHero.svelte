<script lang="ts">
	import { img } from '$lib/data/images';
	import { parallax } from '$lib/actions/parallax';
	import Badge from './ui/Badge.svelte';
	import EmberField from './effects/EmberField.svelte';

	type Props = {
		eyebrow?: string;
		title: string;
		subtitle?: string;
		image: string;
	};
	let { eyebrow, title, subtitle, image }: Props = $props();
</script>

<section class="relative flex min-h-[58vh] items-end overflow-hidden pb-16 pt-32">
	<div class="absolute inset-0 scale-110" use:parallax={{ speed: 0.15 }}>
		<img src={img(image, 1920, 1080)} alt="" fetchpriority="high" class="h-full w-full object-cover" />
	</div>
	<div class="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/60 to-charcoal"></div>
	<div class="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
	<EmberField count={16} />

	<div class="container-px relative z-10 mx-auto w-full max-w-7xl">
		{#if eyebrow}<Badge variant="gold">{eyebrow}</Badge>{/if}
		<h1 class="mt-4 font-display text-5xl leading-[0.92] text-cream sm:text-6xl md:text-7xl">
			{title}
		</h1>
		{#if subtitle}
			<p class="mt-4 max-w-2xl text-lg text-cream-dim">{subtitle}</p>
		{/if}
		<div class="mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-ember to-blaze"></div>
	</div>
</section>
