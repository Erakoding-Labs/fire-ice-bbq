<script lang="ts">
	import { X, ZoomIn } from 'lucide-svelte';
	import { fade, scale } from 'svelte/transition';
	import Seo from '$lib/components/Seo.svelte';
	import PageHero from '$lib/components/PageHero.svelte';
	import CtaBanner from '$lib/components/sections/CtaBanner.svelte';
	import { reveal } from '$lib/actions/reveal';
	import { gallery } from '$lib/data/gallery';
	import { img, photos } from '$lib/data/images';

	let lightbox = $state<{ src: string; alt: string } | null>(null);

	function open(src: string, alt: string) {
		lightbox = { src, alt };
	}
</script>

<Seo
	title="Gallery"
	path="/gallery"
	description="A visual taste of Fire and Ice BBQ — smoked brisket, BBQ ribs, live fire grilling, our pit house atmosphere, food prep and happy guests in Brady, Texas."
	image={photos.grillFire}
/>

<PageHero
	eyebrow="Visual Feast"
	title="The Gallery"
	subtitle="Smoke, fire, and seriously good-looking barbecue. Come hungry."
	image={photos.grillFire}
/>

<section class="bg-charcoal py-20">
	<div class="container-px mx-auto max-w-7xl">
		<div class="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
			{#each gallery as item, i}
				<button
					use:reveal={{ delay: (i % 3) * 0.08, y: 24 }}
					onclick={() => open(img(item.src, 1400), item.alt)}
					class="reveal-init group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-ash/60"
					aria-label="View {item.alt}"
				>
					<img
						src={img(item.src, 700, item.span === 'tall' ? 900 : item.span === 'wide' ? 460 : 600)}
						alt={item.alt}
						loading="lazy"
						class="w-full object-cover transition-transform duration-700 group-hover:scale-110"
					/>
					<div class="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
					<div class="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
						<span class="grid h-12 w-12 place-items-center rounded-full bg-ember/90 text-cream">
							<ZoomIn size={20} />
						</span>
					</div>
					<p class="absolute bottom-4 left-4 right-4 translate-y-2 text-left text-sm font-medium text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
						{item.alt}
					</p>
				</button>
			{/each}
		</div>
	</div>
</section>

{#if lightbox}
	<div
		class="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur"
		transition:fade={{ duration: 200 }}
		onclick={() => (lightbox = null)}
		role="presentation"
	>
		<button
			class="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-ash text-cream hover:bg-cream/10"
			onclick={() => (lightbox = null)}
			aria-label="Close"
		>
			<X size={22} />
		</button>
		<img
			src={lightbox.src}
			alt={lightbox.alt}
			transition:scale={{ duration: 250, start: 0.92 }}
			class="max-h-[85vh] max-w-5xl rounded-2xl object-contain shadow-2xl"
		/>
	</div>
{/if}

<CtaBanner />
