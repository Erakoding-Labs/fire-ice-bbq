<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import Hero from '$lib/components/sections/Hero.svelte';
	import Features from '$lib/components/sections/Features.svelte';
	import FeaturedMenu from '$lib/components/sections/FeaturedMenu.svelte';
	import TestimonialsPreview from '$lib/components/sections/TestimonialsPreview.svelte';
	import LocationHours from '$lib/components/sections/LocationHours.svelte';
	import CtaBanner from '$lib/components/sections/CtaBanner.svelte';
</script>

<Seo path="/" />

<Hero />
<Features />
<FeaturedMenu />
<TestimonialsPreview />
<LocationHours />
<CtaBanner />
