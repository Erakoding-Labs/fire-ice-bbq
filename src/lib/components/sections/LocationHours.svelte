<script lang="ts">
	import { MapPin, Phone, Clock, Navigation } from 'lucide-svelte';
	import { reveal } from '$lib/actions/reveal';
	import { site } from '$lib/config/site';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import Button from '$lib/components/ui/Button.svelte';

	const today = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][
		new Date().getDay()
	];
</script>

<section class="relative overflow-hidden bg-black py-24">
	<div class="container-px mx-auto max-w-7xl">
		<SectionHeading
			eyebrow="Find Us"
			title="Come Pull Up A Chair"
			subtitle="Right on Commerce Street in downtown Brady. Dine in or grab it to go."
			align="left"
		/>

		<div class="mt-14 grid items-stretch gap-8 lg:grid-cols-2">
			<!-- Info -->
			<div use:reveal class="reveal-init space-y-6">
				<div class="flex items-start gap-4 rounded-2xl border border-ash/60 bg-charcoal-light/50 p-6">
					<div class="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ember/15 text-flame">
						<MapPin size={22} />
					</div>
					<div>
						<h3 class="font-heading text-lg font-semibold text-cream">Location</h3>
						<p class="mt-1 text-cream-dim">{site.address.street}, {site.address.city}, {site.address.state} {site.address.zip}</p>
						<a
							href={site.mapsLink}
							target="_blank"
							rel="noopener noreferrer"
							class="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-flame hover:underline"
						>
							<Navigation size={14} /> Get Directions
						</a>
					</div>
				</div>

				<div class="flex items-start gap-4 rounded-2xl border border-ash/60 bg-charcoal-light/50 p-6">
					<div class="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ember/15 text-flame">
						<Phone size={22} />
					</div>
					<div>
						<h3 class="font-heading text-lg font-semibold text-cream">Call Ahead</h3>
						<a href={site.phoneHref} class="mt-1 block text-cream-dim hover:text-flame">{site.phone}</a>
						<p class="mt-1 text-sm text-cream-dim">Dine-in · Takeout available</p>
					</div>
				</div>

				<div class="rounded-2xl border border-ash/60 bg-charcoal-light/50 p-6">
					<div class="flex items-center gap-3">
						<div class="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ember/15 text-flame">
							<Clock size={22} />
						</div>
						<h3 class="font-heading text-lg font-semibold text-cream">Hours</h3>
					</div>
					<ul class="mt-4 space-y-1.5 text-sm">
						{#each site.hours as h}
							<li
								class="flex justify-between rounded-lg px-2 py-1 {h.day === today
									? 'bg-ember/10 font-semibold text-cream'
									: ''}"
							>
								<span class="text-cream-dim">{h.day}{h.day === today ? ' · Today' : ''}</span>
								<span class={h.open === 'Closed' ? 'text-blaze' : 'text-cream'}>{h.open}</span>
							</li>
						{/each}
					</ul>
				</div>
			</div>

			<!-- Map -->
			<div use:reveal={{ delay: 0.1 }} class="reveal-init min-h-[420px] overflow-hidden rounded-2xl border border-ash/60">
				<iframe
					title="Map to {site.name}"
					src={site.mapsEmbed}
					class="h-full min-h-[420px] w-full grayscale-[0.3] contrast-[1.1]"
					style="border:0"
					loading="lazy"
					referrerpolicy="no-referrer-when-downgrade"
					allowfullscreen
				></iframe>
			</div>
		</div>
	</div>
</section>
