import type { Action } from 'svelte/action';

/**
 * Lightweight parallax: translates the node vertically as it scrolls
 * through the viewport. `speed` < 1 moves slower than scroll (depth).
 */
export const parallax: Action<HTMLElement, { speed?: number } | undefined> = (node, params) => {
	let speed = params?.speed ?? 0.3;
	let frame = 0;

	const reduce =
		typeof window !== 'undefined' &&
		window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

	const update = () => {
		frame = 0;
		const rect = node.getBoundingClientRect();
		const viewportH = window.innerHeight;
		// Offset relative to viewport center.
		const offset = rect.top + rect.height / 2 - viewportH / 2;
		node.style.transform = `translate3d(0, ${(-offset * speed).toFixed(2)}px, 0)`;
	};

	const onScroll = () => {
		if (frame) return;
		frame = requestAnimationFrame(update);
	};

	if (!reduce) {
		update();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll, { passive: true });
	}

	return {
		update(params) {
			speed = params?.speed ?? 0.3;
		},
		destroy() {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
			if (frame) cancelAnimationFrame(frame);
		}
	};
};
