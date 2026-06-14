<script lang="ts">
	/**
	 * Decorative rising-ember + smoke effect for hero/CTA backgrounds.
	 * Pure CSS animation, pointer-events-none, respects reduced-motion.
	 */
	type Props = { count?: number; class?: string };
	let { count = 26, class: className = '' }: Props = $props();

	// Deterministic pseudo-random so SSR and client markup match.
	const embers = $derived(Array.from({ length: count }, (_, i) => {
		const seed = (i * 9301 + 49297) % 233280;
		const r = seed / 233280;
		const r2 = ((i * 4801 + 12345) % 233280) / 233280;
		return {
			left: (r * 100).toFixed(2),
			size: (2 + r2 * 5).toFixed(1),
			delay: (r * 6).toFixed(2),
			duration: (5 + r2 * 5).toFixed(2),
			opacity: (0.4 + r2 * 0.6).toFixed(2)
		};
	}));
</script>

<div class="pointer-events-none absolute inset-0 overflow-hidden {className}" aria-hidden="true">
	{#each embers as e}
		<span
			class="absolute bottom-0 rounded-full bg-gradient-to-t from-ember to-gold-light blur-[0.5px] motion-safe:animate-ember-rise"
			style="left:{e.left}%; width:{e.size}px; height:{e.size}px; animation-delay:{e.delay}s; animation-duration:{e.duration}s; opacity:{e.opacity}"
		></span>
	{/each}
</div>
