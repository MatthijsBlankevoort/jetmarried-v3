/**
 * The veil on the homepage: one fixed WebGL canvas with two pieces of tulle.
 *
 * 1. The curtain hangs in front of the opening photo (left on wide screens,
 *    bottom on narrow ones) and is drawn aside while you scroll.
 * 2. The train comes up over the photo from below and turns into the flat page
 *    colour, so the opening has no hard bottom edge.
 * Sections marked with data-fabric show the folds of the train again further down.
 *
 * Without WebGL the page keeps the still gradient veil from Hero.astro.
 */
const NARROW = 820;

const FRAGMENT = `precision highp float;
uniform vec2 uRes;       // canvas size in pixels
uniform float uTime;
uniform float uOpen;     // 0 = curtain hangs, 1 = drawn aside
uniform float uBottom;   // bottom of the opening, in viewport heights
uniform float uNarrow;
uniform vec2 uFabric;    // top and bottom of the data-fabric section on screen, in viewport heights
uniform vec2 uPointer, uSpeed;

const vec3 LIGHT = vec3(1., .988, .962);
const vec3 GROUND = vec3(.9686, .9373, .8863); // --color-champagne
const vec3 SHADE = vec3(.815, .715, .565);

// Height of the curtain: pleated at the top, fanning out downwards.
float pleats(vec2 p, float seed) {
	float x = (p.x - uRes.x / uRes.y * .56) / (.74 + .30 * p.y) + seed * 1.37;
	x += .055 * sin(p.y * 2.3 + uTime * .33 + seed * 2.) + .022 * sin(p.y * 5.1 - uTime * .47 + x * 3.);
	float f = uNarrow > .5 ? 1.9 : 1.;
	return sin(x * 6.1 * f + seed)
		+ .55 * sin(x * 12.7 * f + 1.3 * sin(p.y * 1.1 + seed) + seed * 2.3)
		+ .26 * sin(x * 25. * f + sin(p.y * 2. + uTime * .2) * .8)
		+ .10 * sin(x * 49. * f + p.y * 1.5);
}

// Height of the train: long diagonal folds.
float folds(vec2 p, float seed) {
	vec2 r = vec2(p.x * .86 + p.y * .5, p.y * .94 - p.x * .42);
	r.y += .06 * sin(r.x * 1.8 + uTime * .14 + seed) + .012 * sin(r.x * 4.6 - uTime * .18);
	return sin(r.y * 5.6 + seed)
		+ .5 * sin(r.y * 11.3 + 1.4 * sin(r.x * 1.2) + seed * 2.)
		+ .22 * sin(r.y * 23. + sin(r.x * 2.) * 1.5);
}

// Colour and cover of one layer. Where the fabric tilts you look through more thread, so it covers more.
vec4 layer(vec2 slope, float cover, float strength) {
	float steep = length(slope) * strength;
	float depth = sqrt(1. + steep * steep);
	float light = clamp(.5 + .5 * (-slope.x * .75 + slope.y * .55) * strength / depth, 0., 1.);
	vec3 colour = mix(SHADE, GROUND, smoothstep(0., .52, light));
	colour = mix(colour, LIGHT, smoothstep(.5, 1., light));
	return vec4(colour, 1. - pow(1. - cover, depth));
}

// Puts a layer behind what is already there (premultiplied alpha).
void add(inout vec4 result, vec4 behind) {
	float a = behind.a * (1. - result.a);
	result.rgb += behind.rgb * a;
	result.a += a;
}

void main() {
	vec2 uv = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uRes.y;
	float aspect = uRes.x / uRes.y, x = uv.x / aspect;
	const float e = .0025;
	vec4 result = vec4(0.);

	// The train
	float hem = .065 * sin(x * 3.1 + .4) + .010 * sin(x * 7. + uTime * .16) + .15 * (.5 - x);
	float below = uv.y - (uBottom - .62 + hem);
	if (below > -.02) {
		// The folds fade out further down, until the fabric is the plain page colour.
		float relief = 1. - .75 * smoothstep(.7, 1.6, below) - .25 * smoothstep(1.6, 2.4, below);
		relief = max(relief, .8 * smoothstep(uFabric.x - .1, uFabric.x + .5, uv.y) * (1. - smoothstep(uFabric.y - .5, uFabric.y + .1, uv.y)));
		for (int i = 0; i < 3; i++) {
			float s = float(i);
			float d = below - s * .10 - .007 * folds(uv * 1.3 - vec2(0., uBottom), s + 3.);
			if (d < 0.) continue;
			vec2 p = vec2(uv.x, uv.y - uBottom) + .03 * s;
			float h = folds(p, s);
			vec2 slope = vec2(folds(p + vec2(e, 0.), s) - h, folds(p + vec2(0., e), s) - h) / e;
			vec4 cloth = layer(slope * relief, mix(.34, .9, smoothstep(.05, .42, d)), .085);
			cloth.rgb = mix(GROUND, cloth.rgb, min(1., relief * 4.));
			cloth.a = max(cloth.a, (1. - smoothstep(0., .0035, abs(d - .004))) * .75);
			add(result, cloth);
		}
		add(result, vec4(GROUND, smoothstep(.30, .60, below)));
	}

	// The curtain
	float inside = uNarrow > .5
		? uv.y - (.29 + uOpen * 1.05 + .035 * sin(x * 4.2 + uTime * .3 + .6) - .10 * (x - .5))
		: .63 + .05 * sin(uv.y * 3.1 + .5 + uTime * .16) + .40 * uv.y * uv.y * uv.y - uOpen * 1.55 - x;
	if (inside > -.03) {
		vec2 p = uNarrow > .5
			? vec2(uv.y * .75 - uOpen * .7 + x * .10, uv.x * .8)
			: vec2(uv.x * (1. - .10 * uv.y) + uOpen * aspect * 1.02, uv.y);
		vec2 m = uv - uPointer;
		p += exp(-dot(m, m) * (uNarrow > .5 ? 18. : 9.)) * uSpeed * .02;
		for (int i = 0; i < 3; i++) {
			float s = float(i);
			float h = pleats(p, s);
			float d = inside - s * .085 - .008 * h;
			if (d < 0.) continue;
			vec2 slope = vec2(pleats(p + vec2(e, 0.), s) - h, pleats(p + vec2(0., e), s) - h) / e;
			vec4 cloth = layer(slope, mix(.15, .60, smoothstep(.08, .44, d)), .055);
			// Soft edge: the fabric starts almost invisible, with only a hint of a hem.
			cloth.a *= smoothstep(0., .075, d);
			cloth.a = max(cloth.a, (1. - smoothstep(.0008, .0030, abs(d - .003))) * .24);
			add(result, cloth);
		}
		float solid = uNarrow > .5 ? smoothstep(.20, .44, inside) : smoothstep(.27, .50, inside);
		add(result, vec4(GROUND, solid));
	}

	// A little grain against banding, only where there is fabric relief.
	float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.98, 78.23))) * 43758.5) - .5;
	result.rgb += grain * .012 * result.a * step(below, 2.2);
	gl_FragColor = result;
}`;

const clamp = (x: number, min = 0, max = 1) => Math.min(max, Math.max(min, x));
const ease = (x: number, from: number, to: number) => {
	const t = clamp((x - from) / (to - from));
	return t * t * (3 - 2 * t);
};

type Uniforms = {
	uTime: number;
	uOpen: number;
	uBottom: number;
	uNarrow: number;
	uFabric: [number, number];
	uPointer: [number, number];
	uSpeed: [number, number];
};

/** Compiles the shader; returns a draw function, or null when WebGL is not available. */
const createFabric = (canvas: HTMLCanvasElement) => {
	const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true });
	const program = gl?.createProgram();
	if (!gl || !program) return null;

	const sources: [number, string][] = [
		[gl.VERTEX_SHADER, 'attribute vec2 aPosition; void main() { gl_Position = vec4(aPosition, 0., 1.); }'],
		[gl.FRAGMENT_SHADER, FRAGMENT],
	];
	for (const [type, source] of sources) {
		const shader = gl.createShader(type);
		if (!shader) return null;
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		gl.attachShader(program, shader);
	}
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
	gl.useProgram(program);

	// One triangle that covers the whole canvas.
	gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
	gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
	const position = gl.getAttribLocation(program, 'aPosition');
	gl.enableVertexAttribArray(position);
	gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

	const at = (name: string) => gl.getUniformLocation(program, name);
	const locations = {
		uRes: at('uRes'),
		uTime: at('uTime'),
		uOpen: at('uOpen'),
		uBottom: at('uBottom'),
		uNarrow: at('uNarrow'),
		uFabric: at('uFabric'),
		uPointer: at('uPointer'),
		uSpeed: at('uSpeed'),
	};

	return (u: Uniforms) => {
		// Fabric is soft, so more than 1.5 pixels per CSS pixel adds cost and no detail.
		const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
		const width = Math.round(canvas.clientWidth * ratio);
		const height = Math.round(canvas.clientHeight * ratio);
		if (canvas.width !== width || canvas.height !== height) {
			canvas.width = width;
			canvas.height = height;
			gl.viewport(0, 0, width, height);
		}
		gl.uniform2f(locations.uRes, width, height);
		gl.uniform1f(locations.uTime, u.uTime);
		gl.uniform1f(locations.uOpen, u.uOpen);
		gl.uniform1f(locations.uBottom, u.uBottom);
		gl.uniform1f(locations.uNarrow, u.uNarrow);
		gl.uniform2f(locations.uFabric, ...u.uFabric);
		gl.uniform2f(locations.uPointer, ...u.uPointer);
		gl.uniform2f(locations.uSpeed, ...u.uSpeed);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
	};
};

const canvas = document.querySelector<HTMLCanvasElement>('[data-veil]');
const opening = document.querySelector<HTMLElement>('[data-opening]');
const copy = document.querySelector<HTMLElement>('[data-copy]');
const photo = document.querySelector<HTMLElement>('[data-photo]');
const header = document.querySelector<HTMLElement>('[data-header]');
const fabrics = [...document.querySelectorAll<HTMLElement>('[data-fabric]')];
const draw = canvas && createFabric(canvas);

if (canvas && opening && copy && draw) {
	document.documentElement.classList.add('has-veil');
	canvas.addEventListener('webglcontextlost', () => document.documentElement.classList.remove('has-veil'));

	const still = window.matchMedia('(prefers-reduced-motion: reduce)');
	const target = { x: 0.6, y: 0.4 };
	const pointer = { x: 0.6, y: 0.4 };
	const speed = { x: 0, y: 0 };
	let progress: number | null = null;
	let start: number | null = null;

	window.addEventListener('pointermove', (event) => {
		target.x = event.clientX / window.innerHeight;
		target.y = event.clientY / window.innerHeight;
	});

	const frame = (ms: number) => {
		requestAnimationFrame(frame);

		const time = ms / 1000;
		const reduced = still.matches;
		const narrow = window.innerWidth <= NARROW;
		const bottom = opening.getBoundingClientRect().bottom / canvas.clientHeight;

		// Past this point the fabric is the plain page colour, so there is nothing left to draw.
		// Neighbouring sections share one stretch of fabric.
		const shown = fabrics
			.map((el) => el.getBoundingClientRect())
			.filter((box) => box.bottom > 0 && box.top < canvas.clientHeight);
		const fabric = shown.length > 0 && { top: shown[0].top, bottom: shown[shown.length - 1].bottom };
		const visible = bottom > -2 || Boolean(fabric);
		canvas.style.visibility = visible ? '' : 'hidden';
		if (!visible) {
			header?.classList.remove('is-light', 'is-logo-light');
			return;
		}

		start ??= time;
		const wanted = clamp(window.scrollY / (opening.offsetHeight - window.innerHeight));
		progress = progress === null || reduced ? wanted : progress + (wanted - progress) * 0.12;

		// On load the curtain falls into place; scrolling draws it aside again.
		const fall = reduced ? 1 : 1 - Math.pow(1 - clamp((time - start - 0.3) / 2.6), 3.2);
		const open = ease(progress, 0.02, 0.8);
		const curtain = open - (1 - fall) * 0.62;

		const previous = { ...pointer };
		pointer.x += (target.x - pointer.x) * 0.06;
		pointer.y += (target.y - pointer.y) * 0.06;
		speed.x += ((pointer.x - previous.x) * 60 - speed.x) * 0.08;
		speed.y += ((pointer.y - previous.y) * 60 - speed.y) * 0.08;

		copy.style.transform = narrow ? `translateY(${open * 70}vh)` : `translateX(${-open * 58}vw)`;
		copy.style.opacity = String((reduced ? 1 : ease(time - start, 0.6, 1.8)) * (1 - ease(progress, 0.22, 0.5)));
		copy.style.visibility = open > 0.98 ? 'hidden' : '';

		if (photo) {
			// Wide screens: the photo starts to the right of the curtain and slides back to the middle.
			const aside = narrow ? 0 : 1 - Math.min(1, open * 1.5);
			photo.style.transform = narrow
				? `scale(${1.06 - 0.06 * open})`
				: `translate(${15 * aside}%, ${clamp(1 - bottom) * 9}%) scale(${1.2 - 0.2 * open})`;
			photo.style.maskImage = aside ? `linear-gradient(90deg, transparent, #000 ${24 * aside}%)` : '';
		}

		const overPhoto = bottom > 0.8;
		header?.classList.toggle('is-light', overPhoto);
		header?.classList.toggle('is-logo-light', overPhoto && (narrow || curtain > 0.42));

		draw({
			uTime: reduced ? 6 : time,
			uOpen: curtain,
			uBottom: bottom,
			uNarrow: narrow ? 1 : 0,
			uFabric: fabric ? [fabric.top / canvas.clientHeight, fabric.bottom / canvas.clientHeight] : [9, 9],
			uPointer: [pointer.x, pointer.y],
			uSpeed: [clamp(speed.x, -2, 2), clamp(speed.y, -2, 2)],
		});
	};
	requestAnimationFrame(frame);
}

export {};
