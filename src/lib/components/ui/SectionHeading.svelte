<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import Badge from './Badge.svelte';

	type Props = {
		eyebrow?: string;
		title: string;
		subtitle?: string;
		align?: 'center' | 'left';
		class?: string;
	};

	let { eyebrow, title, subtitle, align = 'center', class: className = '' }: Props = $props();
</script>

<div
	use:reveal
	class="reveal-init {align === 'center' ? 'mx-auto text-center' : 'text-left'} max-w-2xl {className}"
>
	{#if eyebrow}
		<div class="mb-4 {align === 'center' ? 'flex justify-center' : ''}">
			<Badge variant="fire">{eyebrow}</Badge>
		</div>
	{/if}
	<h2 class="font-display text-4xl leading-[0.95] sm:text-5xl md:text-6xl">
		{title}
	</h2>
	{#if subtitle}
		<p class="mt-4 text-base text-cream-dim md:text-lg">{subtitle}</p>
	{/if}
	<div
		class="mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-ember to-blaze {align === 'center'
			? 'mx-auto'
			: ''}"
	></div>
</div>
