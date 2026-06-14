<script lang="ts">
	import { page } from '$app/state';
	import { Flame, Menu, X, Phone } from 'lucide-svelte';
	import { fly } from 'svelte/transition';
	import { nav, site } from '$lib/config/site';
	import Button from './ui/Button.svelte';

	let scrolled = $state(false);
	let open = $state(false);

	function onScroll() {
		scrolled = window.scrollY > 24;
	}

	$effect(() => {
		document.body.style.overflow = open ? 'hidden' : '';
	});

	const current = $derived(page.url.pathname);
</script>

<svelte:window on:scroll={onScroll} />

<header
	class="fixed inset-x-0 top-0 z-50 transition-all duration-300 {scrolled || open
		? 'border-b border-ash/60 bg-charcoal/90 backdrop-blur-lg'
		: 'bg-transparent'}"
>
	<nav class="container-px mx-auto flex h-16 max-w-7xl items-center justify-between md:h-20">
		<!-- Brand -->
		<a href="/" class="group flex items-center gap-2.5" aria-label="{site.name} home">
			<span
				class="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-ember to-blaze shadow-lg shadow-ember/30 motion-safe:animate-flicker"
			>
				<Flame size={20} class="text-cream" />
			</span>
			<span class="font-display text-xl leading-none tracking-wide text-cream md:text-2xl">
				Fire <span class="text-gradient-fire">&amp;</span> Ice
				<span class="block text-[0.6rem] tracking-[0.3em] text-cream-dim">BBQ · BRADY, TX</span>
			</span>
		</a>

		<!-- Desktop nav -->
		<ul class="hidden items-center gap-1 lg:flex">
			{#each nav as item}
				<li>
					<a
						href={item.href}
						class="relative rounded-full px-4 py-2 text-sm font-medium uppercase tracking-wide transition-colors {current ===
						item.href
							? 'text-flame'
							: 'text-cream-dim hover:text-cream'}"
						aria-current={current === item.href ? 'page' : undefined}
					>
						{item.label}
						{#if current === item.href}
							<span class="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-ember to-blaze"></span>
						{/if}
					</a>
				</li>
			{/each}
		</ul>

		<div class="hidden items-center gap-3 lg:flex">
			<a
				href={site.phoneHref}
				class="flex items-center gap-2 text-sm font-medium text-cream-dim transition-colors hover:text-flame"
			>
				<Phone size={16} />
				{site.phone}
			</a>
			<Button href="/menu" size="sm">Order Takeout</Button>
		</div>

		<!-- Mobile toggle -->
		<button
			class="grid h-10 w-10 place-items-center rounded-full border border-ash text-cream lg:hidden"
			onclick={() => (open = !open)}
			aria-label={open ? 'Close menu' : 'Open menu'}
			aria-expanded={open}
		>
			{#if open}<X size={20} />{:else}<Menu size={20} />{/if}
		</button>
	</nav>
</header>

<!-- Mobile drawer -->
{#if open}
	<div
		class="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
		transition:fly={{ duration: 200, opacity: 0 }}
		onclick={() => (open = false)}
		role="presentation"
	></div>
	<aside
		class="fixed right-0 top-0 z-40 flex h-dvh w-72 flex-col gap-2 border-l border-ash bg-charcoal px-6 pb-8 pt-24 lg:hidden"
		transition:fly={{ x: 300, duration: 280 }}
	>
		{#each nav as item}
			<a
				href={item.href}
				onclick={() => (open = false)}
				class="rounded-xl px-4 py-3 font-heading text-lg uppercase tracking-wide transition-colors {current ===
				item.href
					? 'bg-ember/10 text-flame'
					: 'text-cream-dim hover:bg-cream/5 hover:text-cream'}"
			>
				{item.label}
			</a>
		{/each}
		<div class="mt-4 space-y-3 border-t border-ash pt-6">
			<a
				href={site.phoneHref}
				class="flex items-center gap-2 text-sm text-cream-dim hover:text-flame"
			>
				<Phone size={16} />{site.phone}
			</a>
			<Button href="/menu" class="w-full" onclick={() => (open = false)}>Order Takeout</Button>
		</div>
	</aside>
{/if}
