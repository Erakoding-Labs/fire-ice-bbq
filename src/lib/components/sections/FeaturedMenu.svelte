<script lang="ts">
	import { ArrowRight } from 'lucide-svelte';
	import { featuredMenu } from '$lib/data/menu';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import MenuCard from '$lib/components/MenuCard.svelte';
	import Button from '$lib/components/ui/Button.svelte';
</script>

<section class="relative overflow-hidden bg-black py-24">
	<div
		class="pointer-events-none absolute left-1/2 top-0 h-72 w-[120%] -translate-x-1/2 bg-[radial-gradient(50%_50%_at_50%_0%,rgba(255,90,31,0.12),transparent)]"
	></div>
	<div class="container-px relative mx-auto max-w-7xl">
		<SectionHeading
			eyebrow="Pit Favorites"
			title="Featured Off The Smoker"
			subtitle="The plates our regulars drive across the Hill Country for. Smoked fresh, every single day."
		/>

		<div class="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
			{#each featuredMenu as item, i}
				<MenuCard {item} delay={(i % 3) * 0.1} />
			{/each}
		</div>

		<div class="mt-14 flex justify-center">
			<Button href="/menu" variant="gold" size="lg">
				See The Full Menu <ArrowRight size={18} />
			</Button>
		</div>
	</div>
</section>
