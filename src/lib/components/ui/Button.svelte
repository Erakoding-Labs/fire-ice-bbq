<script lang="ts" module>
	import { tv, type VariantProps } from 'tailwind-variants';

	export const buttonVariants = tv({
		base: 'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-heading font-semibold uppercase tracking-wider transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal disabled:pointer-events-none disabled:opacity-50',
		variants: {
			variant: {
				primary:
					'bg-gradient-to-r from-ember to-blaze text-cream shadow-lg shadow-ember/25 hover:shadow-ember/50 hover:-translate-y-0.5',
				gold:
					'bg-gradient-to-r from-gold-light to-gold text-black shadow-lg shadow-gold/25 hover:shadow-gold/50 hover:-translate-y-0.5',
				outline:
					'border border-ember/60 text-cream hover:bg-ember/10 hover:border-ember',
				ghost: 'text-cream hover:bg-cream/10',
				dark: 'bg-charcoal-light text-cream border border-ash hover:border-ember/60'
			},
			size: {
				sm: 'h-9 px-4 text-xs',
				md: 'h-11 px-6 text-sm',
				lg: 'h-14 px-8 text-base'
			}
		},
		defaultVariants: { variant: 'primary', size: 'md' }
	});

	export type ButtonVariant = VariantProps<typeof buttonVariants>['variant'];
	export type ButtonSize = VariantProps<typeof buttonVariants>['size'];
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils';

	type Props = {
		variant?: ButtonVariant;
		size?: ButtonSize;
		href?: string;
		class?: string;
		children: Snippet;
	} & HTMLButtonAttributes &
		HTMLAnchorAttributes;

	let {
		variant = 'primary',
		size = 'md',
		href,
		class: className,
		children,
		...rest
	}: Props = $props();
</script>

{#if href}
	<a {href} class={cn(buttonVariants({ variant, size }), className)} {...rest}>
		{@render children()}
	</a>
{:else}
	<button class={cn(buttonVariants({ variant, size }), className)} {...rest}>
		{@render children()}
	</button>
{/if}
