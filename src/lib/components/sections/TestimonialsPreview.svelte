<script lang="ts">
	import { Quote, ArrowRight } from 'lucide-svelte';
	import { reveal } from '$lib/actions/reveal';
	import { reviews } from '$lib/data/reviews';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import Stars from '$lib/components/ui/Stars.svelte';
	import Button from '$lib/components/ui/Button.svelte';

	const preview = reviews.slice(0, 3);
</script>

<section class="relative bg-charcoal py-24">
	<div class="container-px mx-auto max-w-7xl">
		<SectionHeading
			eyebrow="5.0 ★ Rated"
			title="What Texas Is Saying"
			subtitle="Don’t take our word for it — here’s what guests say after their first bite."
		/>

		<div class="mt-16 grid gap-6 md:grid-cols-3">
			{#each preview as review, i}
				<figure
					use:reveal={{ delay: i * 0.12 }}
					class="reveal-init relative flex flex-col rounded-2xl border border-ash/60 bg-charcoal-light/50 p-7"
				>
					<Quote size={36} class="text-ember/40" />
					<Stars rating={review.rating} class="mt-4" />
					<blockquote class="mt-4 flex-1 text-base leading-relaxed text-cream">
						“{review.quote}”
					</blockquote>
					<figcaption class="mt-6 flex items-center gap-3 border-t border-ash/60 pt-5">
						<span
							class="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-ember to-blaze font-heading font-semibold text-cream"
						>
							{review.initials}
						</span>
						<span>
							<span class="block font-heading font-semibold text-cream">{review.name}</span>
							<span class="block text-xs text-cream-dim">{review.location}</span>
						</span>
					</figcaption>
				</figure>
			{/each}
		</div>

		<div class="mt-14 flex justify-center">
			<Button href="/reviews" variant="outline" size="lg">
				Read All Reviews <ArrowRight size={18} />
			</Button>
		</div>
	</div>
</section>
