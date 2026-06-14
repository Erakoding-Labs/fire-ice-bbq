<script lang="ts">
	import { Flame, MapPin, Phone, Clock, Facebook } from 'lucide-svelte';
	import { nav, site } from '$lib/config/site';
</script>

<footer class="relative border-t border-ash/60 bg-black">
	<div class="container-px mx-auto grid max-w-7xl gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
		<!-- Brand -->
		<div class="lg:col-span-1">
			<a href="/" class="flex items-center gap-2.5">
				<span class="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-ember to-blaze">
					<Flame size={20} class="text-cream" />
				</span>
				<span class="font-display text-2xl tracking-wide text-cream">
					Fire <span class="text-gradient-fire">&amp;</span> Ice
				</span>
			</a>
			<p class="mt-4 max-w-xs text-sm leading-relaxed text-cream-dim">
				Authentic Texas barbecue, slow-smoked over post oak in the heart of Brady, Texas.
				Pull up a chair — you’re family here.
			</p>
			<a
				href={site.social.facebook}
				target="_blank"
				rel="noopener noreferrer"
				class="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-ash text-cream-dim transition-colors hover:border-ember hover:text-flame"
				aria-label="Visit our Facebook page"
			>
				<Facebook size={18} />
			</a>
		</div>

		<!-- Explore -->
		<div>
			<h3 class="font-heading text-sm font-semibold uppercase tracking-widest text-flame">Explore</h3>
			<ul class="mt-4 space-y-2.5">
				{#each nav as item}
					<li>
						<a href={item.href} class="text-sm text-cream-dim transition-colors hover:text-cream">
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</div>

		<!-- Contact -->
		<div>
			<h3 class="font-heading text-sm font-semibold uppercase tracking-widest text-flame">Visit Us</h3>
			<ul class="mt-4 space-y-3 text-sm text-cream-dim">
				<li class="flex gap-3">
					<MapPin size={18} class="mt-0.5 shrink-0 text-ember" />
					<a href={site.mapsLink} target="_blank" rel="noopener noreferrer" class="hover:text-cream">
						{site.address.street}<br />{site.address.city}, {site.address.state} {site.address.zip}
					</a>
				</li>
				<li class="flex gap-3">
					<Phone size={18} class="mt-0.5 shrink-0 text-ember" />
					<a href={site.phoneHref} class="hover:text-cream">{site.phone}</a>
				</li>
			</ul>
		</div>

		<!-- Hours -->
		<div>
			<h3 class="flex items-center gap-2 font-heading text-sm font-semibold uppercase tracking-widest text-flame">
				<Clock size={16} /> Hours
			</h3>
			<ul class="mt-4 space-y-1.5 text-sm">
				{#each site.hours as h}
					<li class="flex justify-between gap-4">
						<span class="text-cream-dim">{h.day}</span>
						<span class={h.open === 'Closed' ? 'text-blaze' : 'text-cream'}>{h.open}</span>
					</li>
				{/each}
			</ul>
		</div>
	</div>

	<div class="border-t border-ash/60">
		<div
			class="container-px mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 py-6 text-xs text-cream-dim sm:flex-row"
		>
			<p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
			<p class="flex items-center gap-1.5">
				Made with <Flame size={12} class="text-ember" /> in Brady, Texas
			</p>
		</div>
	</div>
</footer>
