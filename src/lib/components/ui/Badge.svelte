<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';

	type Props = {
		variant?: 'fire' | 'gold' | 'outline';
		class?: string;
		children: Snippet;
	};

	let { variant = 'fire', class: className, children }: Props = $props();

	const variants = {
		fire: 'bg-ember/15 text-flame border-ember/30',
		gold: 'bg-gold/15 text-gold-light border-gold/30',
		outline: 'bg-transparent text-cream-dim border-ash'
	};
</script>

<span
	class={cn(
		'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-widest font-heading',
		variants[variant],
		className
	)}
>
	{@render children()}
</span>
