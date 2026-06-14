<script lang="ts">
	import { Star } from 'lucide-svelte';
	import { cn } from '$lib/utils';

	type Props = { rating?: number; size?: number; class?: string };
	let { rating = 5, size = 18, class: className }: Props = $props();
</script>

<div class={cn('flex items-center gap-0.5', className)} aria-label={`${rating} out of 5 stars`}>
	{#each Array(5) as _, i}
		<Star
			{size}
			class={i < Math.round(rating)
				? 'fill-gold text-gold'
				: 'fill-transparent text-ash'}
		/>
	{/each}
</div>
