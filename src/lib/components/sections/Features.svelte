<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import { features } from '$lib/data/features';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
</script>

<section class="relative bg-charcoal py-24">
	<div class="container-px mx-auto max-w-7xl">
		<SectionHeading
			eyebrow="Why Fire & Ice"
			title="The Craft Behind Every Plate"
			subtitle="Four things we never compromise on — because great barbecue is earned, not rushed."
		/>

		<div class="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
			{#each features as feature, i}
				{@const Icon = feature.icon}
				<div
					use:reveal={{ delay: i * 0.1 }}
					class="reveal-init group relative overflow-hidden rounded-2xl border border-ash/60 bg-charcoal-light/50 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-ember/50"
				>
					<div
						class="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-ember/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-0"
					></div>
					<div
						class="relative grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-ember/20 to-blaze/10 text-flame ring-1 ring-ember/20"
					>
						<Icon size={26} />
					</div>
					<h3 class="relative mt-5 font-heading text-xl font-semibold text-cream">
						{feature.title}
					</h3>
					<p class="relative mt-2.5 text-sm leading-relaxed text-cream-dim">
						{feature.description}
					</p>
				</div>
			{/each}
		</div>
	</div>
</section>
