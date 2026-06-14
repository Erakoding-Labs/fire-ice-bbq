<script lang="ts">
	import { page } from '$app/state';
	import { Flame } from 'lucide-svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import EmberField from '$lib/components/effects/EmberField.svelte';
</script>

<section class="relative flex min-h-dvh items-center justify-center overflow-hidden bg-charcoal text-center">
	<EmberField count={22} />
	<div class="container-px relative z-10">
		<span class="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-ember to-blaze motion-safe:animate-flicker">
			<Flame size={30} class="text-cream" />
		</span>
		<p class="mt-6 font-display text-8xl text-gradient-fire">{page.status}</p>
		<h1 class="mt-2 font-display text-4xl text-cream">Well, That Went Up In Smoke</h1>
		<p class="mx-auto mt-3 max-w-md text-cream-dim">
			{page.error?.message || 'The page you’re looking for isn’t on the menu.'} Let’s get you back to the good stuff.
		</p>
		<div class="mt-8 flex flex-wrap justify-center gap-4">
			<Button href="/">Back Home</Button>
			<Button href="/menu" variant="outline">View Menu</Button>
		</div>
	</div>
</section>
