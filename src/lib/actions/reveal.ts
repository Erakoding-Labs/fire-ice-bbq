import { inView, animate } from 'motion';
import type { Action } from 'svelte/action';

type RevealOptions = {
	/** Delay before the animation starts, in seconds. */
	delay?: number;
	/** Animation duration, in seconds. */
	duration?: number;
	/** Initial vertical offset, in pixels. */
	y?: number;
	/** Initial horizontal offset, in pixels. */
	x?: number;
	/** Initial scale. */
	scale?: number;
	/** Only animate once (default true). */
	once?: boolean;
	/** Viewport margin passed to the IntersectionObserver. */
	margin?: string;
};

const prefersReducedMotion = () =>
	typeof window !== 'undefined' &&
	window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Scroll-triggered reveal powered by Motion for Svelte (`motion`).
 * Pairs with the `.reveal-init` class for the pre-animation state.
 *
 * Usage: <div use:reveal={{ delay: 0.1 }} class="reveal-init">…</div>
 */
export const reveal: Action<HTMLElement, RevealOptions | undefined> = (node, options) => {
	const opts: Required<RevealOptions> = {
		delay: 0,
		duration: 0.7,
		y: 28,
		x: 0,
		scale: 1,
		once: true,
		margin: '-12% 0px -12% 0px',
		...options
	};

	if (prefersReducedMotion()) {
		node.style.opacity = '1';
		node.style.transform = 'none';
		node.classList.remove('reveal-init');
		return;
	}

	const stop = inView(
		node,
		() => {
			animate(
				node,
				{ opacity: [0, 1], transform: [`translate(${opts.x}px, ${opts.y}px) scale(${opts.scale})`, 'translate(0px, 0px) scale(1)'] },
				{ duration: opts.duration, delay: opts.delay, ease: [0.22, 1, 0.36, 1] }
			);
			node.classList.remove('reveal-init');
			if (opts.once) return undefined;
			return () => {
				node.classList.add('reveal-init');
			};
		},
		{ margin: opts.margin as `${number}px` }
	);

	return {
		destroy() {
			stop();
		}
	};
};
