/**
 * Scroll-driven motion. Every [data-scroll] element gets its progress as the CSS
 * variable --p (0 to 1), and the component's own CSS decides what that means.
 *
 *   data-scroll="pin"   0 when the top reaches the top of the screen, 1 when the bottom reaches the bottom
 *   data-scroll="view"  0 when it enters the screen from below, 1 when it has left at the top
 *
 * The class `has-motion` on <html> switches the pinned layouts on. It is set in
 * Layout.astro, and only without a reduced-motion preference, so every section
 * must also work as a plain block.
 */
const clamp = (x: number, min = 0, max = 1) => Math.min(max, Math.max(min, x));

const items = [...document.querySelectorAll<HTMLElement>('[data-scroll]')].map((el) => ({
	el,
	pin: el.dataset.scroll === 'pin',
	p: -1,
}));

const wanted = ({ el, pin }: (typeof items)[number]) => {
	const { top, height } = el.getBoundingClientRect();
	const screen = window.innerHeight;
	return clamp(pin ? -top / Math.max(1, height - screen) : (screen - top) / (screen + height));
};

const frame = () => {
	requestAnimationFrame(frame);
	for (const item of items) {
		const target = wanted(item);
		if (item.p === target) continue;
		// A little inertia, so the wheel's steps do not show.
		item.p = item.p < 0 || Math.abs(target - item.p) < 0.0005 ? target : item.p + (target - item.p) * 0.14;
		item.el.style.setProperty('--p', item.p.toFixed(4));
		item.el.dispatchEvent(new CustomEvent('progress', { detail: item.p }));
	}
};

if (document.documentElement.classList.contains('has-motion')) requestAnimationFrame(frame);

export {};
