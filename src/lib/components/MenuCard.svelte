<script lang="ts">
	import { Flame } from 'lucide-svelte';
	import { reveal } from '$lib/actions/reveal';
	import { img } from '$lib/data/images';
	import type { MenuItem } from '$lib/data/menu';
	import Badge from './ui/Badge.svelte';

	type Props = { item: MenuItem; delay?: number };
	let { item, delay = 0 }: Props = $props();
</script>

<article
	use:reveal={{ delay }}
	class="reveal-init group relative flex flex-col overflow-hidden rounded-2xl border border-ash/60 bg-charcoal-light/60 backdrop-blur transition-all duration-500 hover:border-ember/50 hover:shadow-2xl hover:shadow-ember/10"
>
	<div class="relative aspect-[4/3] overflow-hidden">
		<img
			src={img(item.image, 700, 525)}
			alt={item.name}
			loading="lazy"
			class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
		/>
		<div class="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent"></div>
		{#if item.signature}
			<div class="absolute left-4 top-4">
				<Badge variant="gold"><Flame size={12} /> Signature</Badge>
			</div>
		{/if}
	</div>

	<div class="flex flex-1 flex-col p-6">
		<div class="flex items-start justify-between gap-3">
			<h3 class="font-heading text-xl font-semibold text-cream">{item.name}</h3>
			<span class="font-display text-2xl text-gradient-fire">{item.price}</span>
		</div>
		<p class="mt-3 flex-1 text-sm leading-relaxed text-cream-dim">{item.description}</p>
	</div>
</article>
