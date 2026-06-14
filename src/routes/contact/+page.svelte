<script lang="ts">
	import { MapPin, Phone, Clock, Mail, Facebook, Send, CheckCircle2, Navigation } from 'lucide-svelte';
	import Seo from '$lib/components/Seo.svelte';
	import PageHero from '$lib/components/PageHero.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import { reveal } from '$lib/actions/reveal';
	import { site } from '$lib/config/site';
	import { photos } from '$lib/data/images';

	let sent = $state(false);
	let form = $state({ name: '', email: '', phone: '', message: '' });

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		// No backend in this static build — wire to a form service
		// (Formspree / Web3Forms / your API) before launch.
		sent = true;
	}

	const inputClass =
		'w-full rounded-xl border border-ash bg-charcoal px-4 py-3 text-cream placeholder:text-cream-dim/60 outline-none transition-colors focus:border-ember focus:ring-1 focus:ring-ember';
</script>

<Seo
	title="Contact"
	path="/contact"
	description="Get in touch with Fire and Ice BBQ in Brady, Texas. Find our address, phone number, business hours, map and contact form. Dine-in and takeout available."
	image={photos.interior}
/>

<PageHero
	eyebrow="Say Howdy"
	title="Get In Touch"
	subtitle="Questions, catering, or a craving? We’d love to hear from you."
	image={photos.interior}
/>

<section class="bg-charcoal py-24">
	<div class="container-px mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
		<!-- Info column -->
		<div use:reveal class="reveal-init space-y-5">
			<Badge variant="fire">Visit · Call · Message</Badge>
			<h2 class="font-display text-4xl sm:text-5xl">Find The Pit House</h2>

			<div class="grid gap-4 sm:grid-cols-2">
				<a href={site.mapsLink} target="_blank" rel="noopener noreferrer" class="group rounded-2xl border border-ash/60 bg-charcoal-light/50 p-5 transition-colors hover:border-ember/50">
					<MapPin class="text-ember" size={22} />
					<h3 class="mt-3 font-heading font-semibold text-cream">Address</h3>
					<p class="mt-1 text-sm text-cream-dim">{site.address.street}, {site.address.city}, {site.address.state} {site.address.zip}</p>
					<span class="mt-2 inline-flex items-center gap-1 text-xs text-flame"><Navigation size={12} /> Directions</span>
				</a>

				<a href={site.phoneHref} class="group rounded-2xl border border-ash/60 bg-charcoal-light/50 p-5 transition-colors hover:border-ember/50">
					<Phone class="text-ember" size={22} />
					<h3 class="mt-3 font-heading font-semibold text-cream">Phone</h3>
					<p class="mt-1 text-sm text-cream-dim">{site.phone}</p>
					<span class="mt-2 inline-block text-xs text-flame">Tap to call</span>
				</a>

				<a href="mailto:{site.email}" class="group rounded-2xl border border-ash/60 bg-charcoal-light/50 p-5 transition-colors hover:border-ember/50">
					<Mail class="text-ember" size={22} />
					<h3 class="mt-3 font-heading font-semibold text-cream">Email</h3>
					<p class="mt-1 break-all text-sm text-cream-dim">{site.email}</p>
				</a>

				<a href={site.social.facebook} target="_blank" rel="noopener noreferrer" class="group rounded-2xl border border-ash/60 bg-charcoal-light/50 p-5 transition-colors hover:border-ember/50">
					<Facebook class="text-ember" size={22} />
					<h3 class="mt-3 font-heading font-semibold text-cream">Facebook</h3>
					<p class="mt-1 text-sm text-cream-dim">Follow for specials & sell-outs</p>
				</a>
			</div>

			<!-- Hours -->
			<div class="rounded-2xl border border-ash/60 bg-charcoal-light/50 p-6">
				<h3 class="flex items-center gap-2 font-heading font-semibold text-cream">
					<Clock size={18} class="text-ember" /> Business Hours
				</h3>
				<ul class="mt-4 space-y-1.5 text-sm">
					{#each site.hours as h}
						<li class="flex justify-between">
							<span class="text-cream-dim">{h.day}</span>
							<span class={h.open === 'Closed' ? 'text-blaze' : 'text-cream'}>{h.open}</span>
						</li>
					{/each}
				</ul>
			</div>
		</div>

		<!-- Form column -->
		<div use:reveal={{ delay: 0.1 }} class="reveal-init">
			<div class="rounded-3xl border border-ash/60 bg-charcoal-light/50 p-7 md:p-9">
				{#if sent}
					<div class="flex flex-col items-center gap-4 py-12 text-center">
						<CheckCircle2 size={56} class="text-ice" />
						<h3 class="font-display text-3xl text-cream">Message Sent!</h3>
						<p class="max-w-sm text-cream-dim">
							Thanks for reaching out, {form.name || 'friend'}. We’ll get back to you quicker than a
							brisket disappears. For anything urgent, give us a call at {site.phone}.
						</p>
						<Button onclick={() => { sent = false; form = { name: '', email: '', phone: '', message: '' }; }} variant="outline">
							Send Another
						</Button>
					</div>
				{:else}
					<h3 class="font-display text-3xl text-cream">Send Us A Message</h3>
					<p class="mt-2 text-sm text-cream-dim">We typically reply within one business day.</p>
					<form class="mt-6 space-y-4" onsubmit={handleSubmit}>
						<div>
							<label for="name" class="mb-1.5 block text-sm font-medium text-cream">Name</label>
							<input id="name" type="text" required bind:value={form.name} placeholder="Your name" class={inputClass} />
						</div>
						<div class="grid gap-4 sm:grid-cols-2">
							<div>
								<label for="email" class="mb-1.5 block text-sm font-medium text-cream">Email</label>
								<input id="email" type="email" required bind:value={form.email} placeholder="you@email.com" class={inputClass} />
							</div>
							<div>
								<label for="phone" class="mb-1.5 block text-sm font-medium text-cream">Phone</label>
								<input id="phone" type="tel" bind:value={form.phone} placeholder="(325) 000-0000" class={inputClass} />
							</div>
						</div>
						<div>
							<label for="message" class="mb-1.5 block text-sm font-medium text-cream">Message</label>
							<textarea id="message" required rows="5" bind:value={form.message} placeholder="Tell us about your order, event or question…" class="{inputClass} resize-none"></textarea>
						</div>
						<Button type="submit" size="lg" class="w-full">
							<Send size={18} /> Send Message
						</Button>
					</form>
				{/if}
			</div>
		</div>
	</div>
</section>

<!-- Full-width map -->
<section class="bg-black pb-24">
	<div class="container-px mx-auto max-w-7xl">
		<div class="overflow-hidden rounded-3xl border border-ash/60">
			<iframe
				title="Map to {site.name}"
				src={site.mapsEmbed}
				class="h-[420px] w-full grayscale-[0.3] contrast-[1.1]"
				style="border:0"
				loading="lazy"
				referrerpolicy="no-referrer-when-downgrade"
				allowfullscreen
			></iframe>
		</div>
	</div>
</section>
