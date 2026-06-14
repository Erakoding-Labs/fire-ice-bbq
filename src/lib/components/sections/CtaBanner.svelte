<script lang="ts">
	import { Phone, UtensilsCrossed } from 'lucide-svelte';
	import { reveal } from '$lib/actions/reveal';
	import { img, photos } from '$lib/data/images';
	import { site } from '$lib/config/site';
	import Button from '$lib/components/ui/Button.svelte';
	import EmberField from '$lib/components/effects/EmberField.svelte';
</script>

<section class="relative overflow-hidden bg-charcoal py-24">
	<div class="absolute inset-0 opacity-30">
		<img src={img(photos.grillFire, 1600, 700)} alt="" class="h-full w-full object-cover" />
	</div>
	<div class="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal"></div>
	<EmberField count={18} />

	<div use:reveal class="reveal-init container-px relative z-10 mx-auto max-w-3xl text-center">
		<h2 class="font-display text-4xl leading-[0.95] sm:text-5xl md:text-6xl">
			Hungry Yet? <span class="text-gradient-fire">Let’s Get Smoking.</span>
		</h2>
		<p class="mx-auto mt-5 max-w-xl text-lg text-cream-dim">
			Call ahead for takeout or come on down and pull up a chair. We’ll save you a plate.
		</p>
		<div class="mt-9 flex flex-wrap justify-center gap-4">
			<Button href="/menu" size="lg"><UtensilsCrossed size={18} /> View Menu</Button>
			<Button href={site.phoneHref} size="lg" variant="gold"><Phone size={18} /> {site.phone}</Button>
		</div>
	</div>
</section>
