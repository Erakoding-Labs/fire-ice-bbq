<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import SchemaOrg from '$lib/components/SchemaOrg.svelte';

	let { children } = $props();
</script>

<SchemaOrg />

<div class="flex min-h-dvh flex-col bg-charcoal">
	<Navbar />
	<main class="flex-1">
		{#key page.url.pathname}
			{@render children()}
		{/key}
	</main>
	<Footer />
</div>
