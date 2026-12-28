/**
 * A picture marked `data-halftone` (Board of directors, the service pages) is redrawn as black and white
 * print dots, with a glowing edge and a charge of yellow that passes through it every five seconds.
 * The picture is an Image element in EmVB: any cut-out with a see-through background works.
 * Without this script or WebGL the plain picture shows. With reduced motion the dots stand still.
 */
const box = document.querySelector<HTMLElement>("main [data-halftone]");
const image = box?.querySelector("img");
const toggle = document.querySelector<HTMLButtonElement>("main [data-halftone-toggle]");

/** Room around the picture for its glow, in CSS pixels. */
const PAD = 40;
const LOOP = 5;
/** Carbon's play--filled, on the same 32px grid as the button's pause icon. */
const PLAY = "M7,28a1,1,0,0,1-1-1V5a1,1,0,0,1,1.4819-.8763l20,11a1,1,0,0,1,0,1.7525l-20,11A1.0005,1.0005,0,0,1,7,28Z";

const VERTEX = "attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }";
const FRAGMENT = `
precision highp float;
uniform sampler2D picture, glow;
uniform vec2 size; // of the canvas, in CSS pixels
uniform float ratio, cell, time, shown;
const float TAU = 6.2831853;
const vec3 INK = vec3(.082, .075, .055), YELLOW = vec3(1., .745, 0.);

void main() {
	vec2 at = vec2(gl_FragCoord.x, size.y * ratio - gl_FragCoord.y) / ratio;
	vec2 uv = at / size;
	float beat = TAU * time / ${LOOP}.;
	// A light sway, most at the top: it keeps the dots moving.
	uv.x += .003 * sin(beat) * (1. - uv.y);

	vec4 photo = texture2D(picture, uv);
	float light = smoothstep(.08, .95, pow(photo.r, .72)) + .04 * sin(beat + uv.x * 7. - uv.y * 4.);
	float charge = (uv.x + uv.y * .35 - mix(-.35, 1.7, fract(time / ${LOOP}.))) / .1;
	charge = exp(-charge * charge);

	// A print screen turned 45 degrees: a pixel is inked where the photo is darker than the screen.
	vec2 turned = vec2(at.x + at.y, at.x - at.y) * .7071 / cell * TAU;
	float dots = .5 + .25 * (cos(turned.x) + cos(turned.y));
	float ink = smoothstep(-.1, .1, dots - light);
	vec3 print = mix(mix(vec3(1.), YELLOW, charge), INK, ink);

	float body = photo.a * smoothstep(dots - .1, dots + .1, shown * 1.2 - .1);
	float halo = texture2D(glow, uv).a * shown * (.6 + .2 * sin(beat) + .8 * charge);
	gl_FragColor = vec4(mix(vec3(1.) * min(halo, 1.), print, body), mix(min(halo, 1.), 1., body));
}`;

if (box && image) {
	const start = () => {
		if (image.naturalWidth) run(box, image);
	};
	if (image.complete) start();
	else image.addEventListener("load", start, { once: true });
}

function run(box: HTMLElement, image: HTMLImageElement) {
	const canvas = document.createElement("canvas");
	canvas.setAttribute("aria-hidden", "true");
	const gl = canvas.getContext("webgl", { antialias: false });
	const program = gl && link(gl);
	if (!gl || !program) return;

	gl.useProgram(program);
	gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
	gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
	gl.enableVertexAttribArray(0);
	gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
	const uniform = (name: string) => gl.getUniformLocation(program, name);
	const uTime = uniform("time");
	const uShown = uniform("shown");
	const textures = ["picture", "glow"].map((name, unit) => {
		gl.uniform1i(uniform(name), unit);
		const texture = gl.createTexture();
		gl.activeTexture(gl.TEXTURE0 + unit);
		gl.bindTexture(gl.TEXTURE_2D, texture);
		for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, wrap, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
		return gl.TEXTURE0 + unit;
	});

	const still = matchMedia("(prefers-reduced-motion: reduce)");
	const pause = toggle?.querySelector("path")?.getAttribute("d") ?? "";
	let paused = false;
	let visible = false;
	let time = 0;
	let last = 0;
	let frame = 0;

	const draw = () => {
		gl.uniform1f(uTime, time);
		// The dots grow in over the first 0.9 seconds.
		gl.uniform1f(uShown, still.matches ? 1 : Math.min(1, time / 0.9));
		gl.drawArrays(gl.TRIANGLES, 0, 3);
	};
	const tick = (now: number) => {
		// A long gap (another tab) is not caught up with.
		time += Math.min(0.1, (now - last) / 1000);
		last = now;
		draw();
		frame = requestAnimationFrame(tick);
	};
	const sync = () => {
		cancelAnimationFrame(frame);
		if (toggle) {
			toggle.hidden = still.matches;
			const label = paused ? "Play animation" : "Pause animation";
			toggle.title = label;
			// The button's text is its name for screen readers; only the icon is in view.
			toggle.lastChild!.textContent = label;
			toggle.querySelector("path")?.setAttribute("d", paused ? PLAY : pause);
		}
		if (visible && !paused && !still.matches) {
			last = performance.now();
			frame = requestAnimationFrame(tick);
		} else draw();
	};

	/** Draws the picture, and its blurred outline, at the size it has on the screen. */
	const resize = () => {
		const { clientWidth, clientHeight } = image;
		if (!clientWidth || !clientHeight) return;
		const ratio = Math.min(devicePixelRatio, 2);
		const width = clientWidth + PAD * 2;
		const height = clientHeight + PAD * 2;
		canvas.width = Math.round(width * ratio);
		canvas.height = Math.round(height * ratio);
		gl.viewport(0, 0, canvas.width, canvas.height);
		gl.uniform2f(uniform("size"), width, height);
		gl.uniform1f(uniform("ratio"), ratio);
		gl.uniform1f(uniform("cell"), clientWidth < 600 ? 3 : 4);
		for (const [unit, scale, blur] of [[textures[0], ratio, 0], [textures[1], 0.5, 18]]) {
			const sheet = document.createElement("canvas");
			sheet.width = Math.round(width * scale);
			sheet.height = Math.round(height * scale);
			const c = sheet.getContext("2d")!;
			c.imageSmoothingQuality = "high";
			if (blur) {
				// Only the shadow falls on the sheet: canvas filters don't work in Safari.
				c.shadowColor = "#fff";
				c.shadowBlur = blur * scale * 2;
				c.shadowOffsetX = sheet.width * 2;
			}
			c.drawImage(image, PAD * scale - (blur ? sheet.width * 2 : 0), PAD * scale, clientWidth * scale, clientHeight * scale);
			gl.activeTexture(unit);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheet);
		}
		draw();
	};

	canvas.addEventListener("webglcontextlost", () => {
		cancelAnimationFrame(frame);
		paused = true;
		canvas.remove();
		box.classList.remove("is-halftone");
	});
	toggle?.addEventListener("click", () => {
		paused = !paused;
		sync();
	});
	still.addEventListener("change", sync);
	box.append(canvas);
	box.classList.add("is-halftone");
	new ResizeObserver(resize).observe(image);
	new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		sync();
	}).observe(box);
}

function link(gl: WebGLRenderingContext) {
	const program = gl.createProgram();
	for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
		const shader = gl.createShader(type);
		if (!shader) return null;
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		gl.attachShader(program, shader);
	}
	gl.bindAttribLocation(program, 0, "p");
	gl.linkProgram(program);
	return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}
