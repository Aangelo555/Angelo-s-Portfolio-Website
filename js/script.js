// used by the animations below, they all turn off if reduce motion is on
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// ===== Smooth scroll (Lenis) =====
// makes mouse wheel scrolling glide. phones keep their normal scrolling
let lenis = null;

if (window.Lenis && !reduceMotion) {
    lenis = new Lenis({ duration: 1.1 });

    function lenisLoop(time) {
        lenis.raf(time);
        requestAnimationFrame(lenisLoop);
    }
    requestAnimationFrame(lenisLoop);
}

// links to a section on the same page glide there too, stopping below the navbar
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (!target || !lenis) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -110 });
    });
});

// Mobile menu
// opens a full screen menu, the icon swaps between menu and close
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

function setMenu(open) {
    navbar.classList.toggle('active', open);
    document.body.classList.toggle('menu-open', open);
    menuIcon.classList.toggle('bx-menu', !open);
    menuIcon.classList.toggle('bx-x', open);

    // page behind the menu shouldn't scroll
    if (lenis) open ? lenis.stop() : lenis.start();
}

menuIcon.onclick = () => {
    setMenu(!navbar.classList.contains('active'));
};

// close it after tapping a link, pressing Escape, or going back to desktop size
navbar.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 991) setMenu(false);
});

// ===== Role roller (home) =====
// the role under "I'm an Aspiring" rolls up to the next one every few seconds
const roleRoll = document.querySelector('#role-roll');

if (roleRoll && !reduceMotion) {
    const list = roleRoll.querySelector('ul');
    const count = list.children.length;

    // copy of the first role at the end, so the loop doesn't jump backwards
    list.appendChild(list.children[0].cloneNode(true));

    let current = 0;

    setInterval(() => {
        current++;
        list.style.transition = '';
        list.style.transform = `translateY(-${current * 100 / (count + 1)}%)`;

        // reached the copy: snap back to the real first one without animating
        if (current === count) {
            setTimeout(() => {
                list.style.transition = 'none';
                list.style.transform = 'translateY(0)';
                current = 0;
            }, 800);
        }
    }, 2600);
}

// Scroll animations
// each item fades in when it scrolls into view
// cards that come in together get a small delay each, so they appear one by one
const observer = new IntersectionObserver((entries) => {
    let count = 0;

    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const item = entry.target;

            if (item.parentElement.classList.contains('stagger')) {
                item.style.setProperty('--delay', count * 0.15 + 's');
                count++;
            }

            item.classList.add('show');
            observer.unobserve(item);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

// watch each card on its own, not the whole grid
document.querySelectorAll('.reveal, .stagger > *').forEach(item => observer.observe(item));

// Navbar gets a background once you scroll,
// hides when you scroll down and comes back when you scroll up
const header = document.querySelector('.header');
let lastScrollY = window.scrollY;

function updateHeader() {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 20);

    const goingDown = y > lastScrollY;
    const menuOpen = document.body.classList.contains('menu-open');
    header.classList.toggle('hidden', goingDown && y > 160 && !menuOpen);

    lastScrollY = y;
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

// ===== Headings: words slide up into place =====
// each word of a big heading is wrapped in a mask, then rises when the heading scrolls in
function splitWords(heading) {
    let index = 0;

    function walk(node) {
        [...node.childNodes].forEach(child => {
            // text: wrap every word
            if (child.nodeType === Node.TEXT_NODE) {
                const parts = child.textContent.split(/(\s+)/);
                const frag = document.createDocumentFragment();

                parts.forEach(part => {
                    if (part === '') return;
                    if (/^\s+$/.test(part)) {
                        frag.appendChild(document.createTextNode(' '));
                        return;
                    }
                    const word = document.createElement('span');
                    word.className = 'word';
                    const inner = document.createElement('span');
                    inner.textContent = part;
                    inner.style.setProperty('--i', index++);
                    word.appendChild(inner);
                    frag.appendChild(word);
                });

                child.replaceWith(frag);
            }
            // elements like a gold span: keep them, wrap the words inside
            else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== 'BR') {
                walk(child);
            }
        });
    }

    walk(heading);
}

const headingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        headingObserver.unobserve(entry.target);
    });
}, { threshold: 0.2 });

if (!reduceMotion) {
    document.querySelectorAll('h1, h2').forEach(heading => {
        splitWords(heading);
        heading.classList.add('split');
        heading.classList.remove('reveal'); // the words do the animation now
        headingObserver.observe(heading);
    });
}

// ===== Page transition =====
// clicking a link to another page slides a panel up over this one,
// then the next page opens with the panel sliding away
const curtain = document.createElement('div');
curtain.className = 'page-curtain';
document.body.appendChild(curtain);

// arrived from a link: start covered, then slide the panel off
if (!reduceMotion && sessionStorage.getItem('curtain')) {
    sessionStorage.removeItem('curtain');
    curtain.style.transform = 'translateY(0)';
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            curtain.style.transform = '';
            curtain.classList.add('leave');
        });
    });
    curtain.addEventListener('transitionend', () => curtain.classList.remove('leave'), { once: true });
}

document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    const isPage = href.endsWith('.html') || href.includes('.html?');
    if (!isPage || link.target === '_blank' || reduceMotion) return;

    link.addEventListener('click', (e) => {
        // let ctrl / cmd click open a new tab like normal
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        sessionStorage.setItem('curtain', '1');
        curtain.classList.add('cover');
        setTimeout(() => { window.location.href = href; }, 550);
    });
});

// going back with the browser button can show the page still covered, so clear it
window.addEventListener('pageshow', (e) => {
    if (e.persisted) curtain.classList.remove('cover', 'leave');
});

// ===== "View" bubble on project images =====
if (finePointer && !reduceMotion) {
    const targets = document.querySelectorAll('.work-img, a.feature-img');

    if (targets.length) {
        const bubble = document.createElement('div');
        bubble.className = 'view-cursor';
        bubble.textContent = 'View';
        document.body.appendChild(bubble);

        // bubble trails a little behind the mouse
        let mx = 0, my = 0, bx = 0, by = 0;
        document.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; });

        function follow() {
            bx += (mx - bx) * 0.2;
            by += (my - by) * 0.2;
            bubble.style.left = bx + 'px';
            bubble.style.top = by + 'px';
            requestAnimationFrame(follow);
        }
        follow();

        targets.forEach(t => {
            t.addEventListener('mouseenter', () => bubble.classList.add('on'));
            t.addEventListener('mouseleave', () => bubble.classList.remove('on'));
        });
    }
}

// ===== Footer: local time and back to top =====
const localTime = document.querySelector('#local-time');

function updateTime() {
    localTime.textContent = new Intl.DateTimeFormat('en-SG', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
        timeZone: 'Asia/Singapore'
    }).format(new Date());
}

if (localTime) {
    updateTime();
    setInterval(updateTime, 30000);
}

const toTop = document.querySelector('.to-top');
if (toTop) {
    toTop.addEventListener('click', () => {
        if (lenis) lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ===== Background: topographic map (WebGL) =====
// slowly shifting contour lines, like a terrain map, drawn on the graphics card
// a soft hill rises under the mouse and those lines turn gold
(function () {
    const canvas = document.createElement('canvas');
    canvas.id = 'bg-canvas';
    document.body.prepend(canvas);

    // no antialias or depth buffer needed for a flat background, saves memory and power
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' });
    if (!gl) return; // no WebGL, the plain dark background shows instead

    // needed for fwidth(), which keeps every line the same thickness
    if (!gl.getExtension('OES_standard_derivatives')) {
        canvas.remove();
        return;
    }

    // if the graphics card resets, fall back to the plain background
    canvas.addEventListener('webglcontextlost', () => canvas.remove());

    const vertexSrc = `
        attribute vec2 pos;
        void main() { gl_Position = vec4(pos, 0.0, 1.0); }
    `;

    const fragmentSrc = `
        #extension GL_OES_standard_derivatives : enable
        #ifdef GL_FRAGMENT_PRECISION_HIGH
        precision highp float;
        #else
        precision mediump float;
        #endif
        uniform vec2 uRes;
        uniform float uTime;
        uniform float uScroll;
        uniform float uFade;
        uniform vec2 uMouse;
        uniform vec3 uBg;
        uniform vec3 uLine;
        uniform vec3 uAccent;

        float hash(vec2 p) {
            vec3 p3 = fract(vec3(p.xyx) * 0.1031);
            p3 += dot(p3, p3.yzx + 33.33);
            return fract((p3.x + p3.y) * p3.z);
        }

        float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                       mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
        }

        float fbm(vec2 p) {
            float v = 0.0;
            float a = 0.5;
            mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
            for (int i = 0; i < 3; i++) {
                v += a * noise(p);
                p = rot * p * 2.0;
                a *= 0.5;
            }
            return v;
        }

        void main() {
            vec2 uv = gl_FragCoord.xy / uRes;
            vec2 p = uv;
            p.x *= uRes.x / uRes.y;
            float t = uTime * 0.025;

            // the map slides up as you scroll, like moving across the terrain
            vec2 m = p * 1.6 + vec2(0.0, uScroll * 2.0);

            // terrain height, slowly shifting
            float h = fbm(m + vec2(t, t * 0.6));

            // a soft hill rises under the mouse
            vec2 mouse = vec2((uMouse.x + 0.5) * uRes.x / uRes.y, uMouse.y + 0.5);
            float near = exp(-dot(p - mouse, p - mouse) * 6.0);
            h += near * 0.12;

            // contour lines: one line every 1/22 of the height, drawn the same thickness everywhere
            float level = h * 22.0;
            float w = fwidth(level);
            float line = 1.0 - smoothstep(w * 0.5, w * 1.5, abs(fract(level + 0.5) - 0.5));

            // every 5th line is stronger, like the index lines on a real map
            float index = step(0.5, 1.0 - step(0.001, abs(mod(floor(level + 0.5), 5.0))));

            float strength = mix(0.1, 0.24, index);
            vec3 lineCol = mix(uLine, uAccent, near * 0.9);
            strength += near * 0.3;

            vec3 col = uBg + lineCol * line * strength;

            // fade the lines out towards the edges so the middle stays calm
            vec2 v = uv - 0.5;
            col = mix(uBg, col, 1.0 - dot(v, v) * 1.2);

            col = col * uFade + uBg * (1.0 - uFade);
            col += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
            gl_FragColor = vec4(col, 1.0);
        }
    `;

    function makeShader(type, src) {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
    }

    const program = gl.createProgram();
    gl.attachShader(program, makeShader(gl.VERTEX_SHADER, vertexSrc));
    gl.attachShader(program, makeShader(gl.FRAGMENT_SHADER, fragmentSrc));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        canvas.remove();
        return;
    }
    gl.useProgram(program);

    // one rectangle that covers the whole screen
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(program, 'pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'uRes');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uScroll = gl.getUniformLocation(program, 'uScroll');
    const uFade = gl.getUniformLocation(program, 'uFade');
    const uMouse = gl.getUniformLocation(program, 'uMouse');

    // colours come from the CSS variables in style.css
    function hexToRgb(hex) {
        const n = parseInt(hex.trim().replace('#', ''), 16);
        return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
    }
    const styles = getComputedStyle(document.documentElement);
    gl.uniform3fv(gl.getUniformLocation(program, 'uBg'), hexToRgb(styles.getPropertyValue('--bg-color')));
    gl.uniform3fv(gl.getUniformLocation(program, 'uLine'), hexToRgb(styles.getPropertyValue('--text-color')));
    gl.uniform3fv(gl.getUniformLocation(program, 'uAccent'), hexToRgb(styles.getPropertyValue('--main-color')));

    let lastFrame = 0; // time of the last draw, 0 means draw straight away

    // full sharpness, since the lines are thin (capped on very high res screens)
    function resize() {
        const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(window.innerWidth * ratio);
        canvas.height = Math.round(window.innerHeight * ratio);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        lastFrame = 0; // resizing clears the canvas, so redraw on the next frame
    }
    resize();
    window.addEventListener('resize', resize);

    // scroll position, smoothed so the map glides
    let scroll = 0, smoothScroll = 0;

    // time of the last scroll or mouse move, used to draw at full speed while things are moving
    let lastMove = 0;

    function updateScroll() {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        scroll = max > 0 ? window.scrollY / max : 0;
        lastMove = performance.now();
    }
    window.addEventListener('scroll', updateScroll);
    updateScroll();

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();

    // mouse position from -0.5 to 0.5, smoothed so the hill follows slowly
    // starts off screen so nothing is gold until the mouse moves
    let mouseX = 5, mouseY = 5, smoothX = 5, smoothY = 5;
    if (window.matchMedia('(hover: hover)').matches && !reduceMotion) {
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX / window.innerWidth - 0.5;
            mouseY = 0.5 - e.clientY / window.innerHeight; // flipped, WebGL counts y from the bottom
            if (smoothX === 5) { smoothX = mouseX; smoothY = mouseY; } // first move, no sliding in from far away
            lastMove = performance.now();
        });
    }

    function draw() {
        if (!reduceMotion) requestAnimationFrame(draw);

        // full speed while scrolling or moving the mouse (and for 1 second after, so it glides to a stop)
        // when nothing is happening the map moves slowly, so 30 frames a second is plenty and saves power
        const now = performance.now();
        const moving = now - lastMove < 1000;
        if (!reduceMotion && !moving && now - lastFrame < 32) return;

        // frames since last draw (1 on a 60Hz screen), so easing is the same speed on any screen
        const frames = (now - lastFrame) / 16.7;
        lastFrame = now;

        smoothScroll += (scroll - smoothScroll) * (1 - Math.pow(0.95, frames));
        smoothX += (mouseX - smoothX) * (1 - Math.pow(0.9, frames));
        smoothY += (mouseY - smoothY) * (1 - Math.pow(0.9, frames));
        gl.uniform2f(uMouse, smoothX, smoothY);

        // time loops so the numbers never get too big
        const seconds = ((now - start) / 1000) % 10000;
        gl.uniform1f(uTime, reduceMotion ? 10 : 10 + seconds);
        gl.uniform1f(uScroll, smoothScroll);

        // fades in over 1.5 seconds the first time the page opens
        const fade = Math.min(seconds / 1.5, 1);
        gl.uniform1f(uFade, reduceMotion ? 1 : fade * fade * (3 - 2 * fade));

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    draw();

    // with reduce motion on, only redraw when scrolling, no constant animation
    if (reduceMotion) window.addEventListener('scroll', () => requestAnimationFrame(draw));
})();