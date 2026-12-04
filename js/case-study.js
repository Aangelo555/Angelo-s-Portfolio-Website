// ==========================================================
// CASE STUDY PAGE
// Reads ?id= from the link, finds that project in PROJECTS
// (js/case-study-data.js) and builds the page from it.
// ==========================================================

const projectRoot = document.getElementById("project");
const projectId = new URLSearchParams(window.location.search).get("id");
const project = PROJECTS[projectId];

// ===== HELPERS =====
// 1 -> "01"
function pad(num) {
    return String(num).padStart(2, "0");
}

// "How it's built" -> "how-its-built", used for the chapter links
function slugify(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

// outside links open in a new tab
function linkTarget(url) {
    return url.startsWith("http") ? ' target="_blank" rel="noopener"' : "";
}

// stops code being read as HTML
function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// basic colouring for comments (// or #), strings and keywords
function highlight(code) {
    const pattern = /(\/\/[^\n]*|(?<=^|\s)#[^\n]*)|("[^"\n]*")|\b(const|let|if|return|export|function|null)\b/gm;
    return escapeHtml(code).replace(pattern, (match, comment, string) => {
        if (comment) return `<i class="tok-comment">${match}</i>`;
        if (string) return `<i class="tok-string">${match}</i>`;
        return `<i class="tok-key">${match}</i>`;
    });
}

// ===== BLOCKS =====
// each block type in case-study-data.js has one function here

// big intro sentence
function leadBlock(b) {
    return `<p class="b-lead">${b.text}</p>`;
}

// normal paragraphs
function textBlock(b) {
    return `<div class="b-text">${b.text.map(p => `<p>${p}</p>`).join("")}</div>`;
}

// label on the left, detail on the right
function specsBlock(b) {
    const rows = b.rows.map(row => `<div><dt>${row[0]}</dt><dd>${row[1]}</dd></div>`).join("");
    const title = b.title ? `<h3 class="b-label">${b.title}</h3>` : "";
    return `<div class="b-specs">${title}<dl>${rows}</dl></div>`;
}

// competitors side by side
function compareBlock(b) {
    const apps = b.apps.map(app => `
        <article>
            <h3>${app.name}</h3>
            <p>${app.text}</p>
        </article>`).join("");
    return `<div class="b-compare">${apps}</div>`;
}

// numbered cards, used for steps and features
function gridBlock(b) {
    const items = b.items.map((item, i) => `
        <li>
            <small>${pad(i + 1)}</small>
            <h3>${item.title}</h3>
            <p>${item.text}</p>
        </li>`).join("");
    return `<ol class="b-grid">${items}</ol>`;
}

// numbered points, one per line
function pointsBlock(b) {
    const items = b.items.map((item, i) => `<li><small>${pad(i + 1)}</small><p>${item}</p></li>`).join("");
    return `<ol class="b-points">${items}</ol>`;
}

// screenshot with a caption
function imageBlock(b) {
    return `
        <figure class="b-image">
            <img src="${b.src}" alt="${b.caption}" loading="lazy">
            <figcaption>${b.caption}</figcaption>
        </figure>`;
}

// images side by side. "columns" sets their widths, e.g. "3fr 2fr"
function galleryBlock(b) {
    const figures = b.items.map(item => `
        <figure>
            <img src="${item.src}" alt="${item.caption}" loading="lazy">
            <figcaption>${item.caption}</figcaption>
        </figure>`).join("");
    return `<div class="b-gallery" style="grid-template-columns: ${b.columns || "1fr 1fr"}">${figures}</div>`;
}

// video, only loads when you press play
function videoBlock(b) {
    return `
        <figure class="b-video">
            <video controls preload="none" playsinline poster="${b.poster}">
                <source src="${b.src}" type="video/mp4">
            </video>
            <figcaption>${b.caption}</figcaption>
        </figure>`;
}

// front end -> back end -> database
function stackBlock(b) {
    const parts = b.parts.map(part => `
        <div>
            <small>${part.label}</small>
            <h3>${part.name}</h3>
            <em>${part.host}</em>
            <p>${part.text}</p>
        </div>`).join("");
    return `<div class="b-stack">${parts}</div>`;
}

// first row is the header. "mono" is how many columns from the left use the code font
function tableBlock(b) {
    const mono = b.mono || 0;
    const head = b.rows[0].map(cell => `<th>${cell}</th>`).join("");
    const body = b.rows.slice(1).map(row => `<tr>${row.map((cell, i) => `<td${i < mono ? ' class="mono"' : ""}>${cell}</td>`).join("")}</tr>`).join("");
    return `
        <div class="b-table">
            <table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
        </div>`;
}

// code with the file name on top
function codeBlock(b) {
    return `
        <figure class="b-code">
            <div class="code-bar"><b>${b.file}</b><small>${b.lang}</small></div>
            <pre><code>${highlight(b.code)}</code></pre>
            ${b.caption ? `<figcaption>${b.caption}</figcaption>` : ""}
        </figure>`;
}

// big numbers with a short label under each
function statsBlock(b) {
    const items = b.items.map(item => `<div><dt>${item.value}</dt><dd>${item.label}</dd></div>`).join("");
    return `<dl class="b-stats">${items}</dl>`;
}

// question on the left, the answer with its key number on the right
function findingsBlock(b) {
    const items = b.items.map((item, i) => `
        <li>
            <div class="finding-q">
                <small>Q${i + 1}</small>
                <h3>${item.question}</h3>
            </div>
            <div class="finding-a">
                <strong>${item.stat}</strong>
                <span>${item.statLabel}</span>
                <p>${item.text}</p>
            </div>
        </li>`).join("");
    return `<ol class="b-findings">${items}</ol>`;
}

// steps of a pipeline, the ones marked "mine" are highlighted
function pipelineBlock(b) {
    const steps = b.steps.map((step, i) => `
        <li${step.mine ? ' class="mine"' : ""}>
            <small>${pad(i + 1)}${step.mine ? "<em>My part</em>" : ""}</small>
            <h3>${step.title}</h3>
            <p>${step.text}</p>
        </li>`).join("");
    return `<ol class="b-pipeline">${steps}</ol>`;
}

// tabs, each tab holds its own blocks. only the first one shows at the start
function tabsBlock(b, chapterSlug) {
    const buttons = b.tabs.map((tab, i) => `
        <button type="button" role="tab" id="${chapterSlug}-tab-${i}" aria-controls="${chapterSlug}-panel-${i}" aria-selected="${i === 0}">${tab.label}</button>`).join("");

    const panels = b.tabs.map((tab, i) => `
        <div role="tabpanel" id="${chapterSlug}-panel-${i}" aria-labelledby="${chapterSlug}-tab-${i}"${i === 0 ? "" : " hidden"}>
            ${tab.blocks.map(inner => blockHtml(inner)).join("")}
        </div>`).join("");

    return `
        <div class="b-tabs">
            <div class="tab-list" role="tablist">${buttons}</div>
            ${panels}
        </div>`;
}

const BLOCKS = {
    lead: leadBlock,
    text: textBlock,
    specs: specsBlock,
    compare: compareBlock,
    grid: gridBlock,
    points: pointsBlock,
    image: imageBlock,
    gallery: galleryBlock,
    video: videoBlock,
    stack: stackBlock,
    table: tableBlock,
    code: codeBlock,
    pipeline: pipelineBlock,
    stats: statsBlock,
    findings: findingsBlock,
    tabs: tabsBlock
};

function blockHtml(b, chapterSlug) {
    return BLOCKS[b.type](b, chapterSlug);
}

// ===== CHAPTERS =====
function chapterHtml(chapter, i) {
    const slug = slugify(chapter.label);
    const blocks = chapter.blocks.map(b => `<div class="block reveal">${blockHtml(b, slug)}</div>`).join("");
    return `
        <section class="chapter" id="${slug}">
            <header class="chapter-head reveal">
                <p class="chapter-tag"><b>${pad(i + 1)}</b>${chapter.label}</p>
                <h2>${chapter.title}</h2>
            </header>
            ${blocks}
        </section>`;
}

// ===== SIDE INDEX =====
// list of chapters that stays on screen, the current one lights up
function indexHtml() {
    const items = project.chapters.map((chapter, i) => `
        <li><a href="#${slugify(chapter.label)}"><b>${pad(i + 1)}</b>${chapter.label}</a></li>`).join("");
    const links = project.links.map(l => `<a href="${l.url}"${linkTarget(l.url)}>${l.label} <i class="bx bx-link-external"></i></a>`).join("");

    return `
        <aside class="case-index">
            <p class="b-label">On this page</p>
            <ol>${items}</ol>
            <div class="index-links">${links}</div>
        </aside>`;
}

// ===== CREDITS + REFERENCES =====
// a column only shows if the project has something in it
function sourcesHtml() {
    const column = (title, links) => {
        if (!links || links.length === 0) return "";
        // a credit without a link is just text
        const items = links.map(l => l.url ? `<li><a href="${l.url}"${linkTarget(l.url)}>${l.label}</a></li>` : `<li>${l.label}</li>`).join("");
        return `<div><h3 class="b-label">${title}</h3><ul>${items}</ul></div>`;
    };
    return `
        <div class="case-sources reveal">
            ${column("Credits", project.credits)}
            ${column("References", project.references)}
        </div>`;
}

// ===== NEXT PROJECT =====
// the one after this in PROJECT_ORDER, or back to all projects at the end
function nextHtml() {
    const nextId = PROJECT_ORDER[PROJECT_ORDER.indexOf(projectId) + 1];
    const href = nextId ? `./case-study.html?id=${nextId}` : "./projects.html";
    const small = nextId ? "Next project" : "That's the last one";
    const title = nextId ? PROJECTS[nextId].title : "All projects";

    return `
        <a href="${href}" class="case-next">
            <small>${small}</small>
            <strong>${title}<i class="bx bx-right-arrow-alt"></i></strong>
        </a>`;
}

// ===== TABS =====
function setupTabs() {
    document.querySelectorAll(".b-tabs").forEach(tabs => {
        const buttons = tabs.querySelectorAll('[role="tab"]');
        const panels = tabs.querySelectorAll('[role="tabpanel"]');

        buttons.forEach((button, i) => {
            button.addEventListener("click", () => {
                buttons.forEach((b, j) => {
                    b.setAttribute("aria-selected", j === i);
                    panels[j].hidden = j !== i;
                });
            });
        });
    });
}

// ===== SIDE INDEX: CURRENT CHAPTER + PROGRESS LINE =====
function setupIndex() {
    const index = document.querySelector(".case-index");
    const layout = document.querySelector(".case-layout");
    const links = index.querySelectorAll("ol a");

    // light up the chapter that's in the middle of the screen
    const chapterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            links.forEach(link => {
                link.classList.toggle("current", link.getAttribute("href") === "#" + entry.target.id);
            });
        });
    }, { rootMargin: "-45% 0px -50% 0px" });

    document.querySelectorAll(".chapter").forEach(chapter => chapterObserver.observe(chapter));

    // how far through the write-up you are, 0 to 1
    function updateProgress() {
        const box = layout.getBoundingClientRect();
        const scrolled = (window.innerHeight * 0.5 - box.top) / box.height;
        index.style.setProperty("--progress", Math.min(Math.max(scrolled, 0), 1));
    }

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
}

// ===== BUILD THE PAGE =====
if (!project) {
    projectRoot.innerHTML = `
        <section class="case-hero">
            <h1>Project not found</h1>
            <p class="case-summary">That project doesn't exist, or the link is wrong.</p>
            <div class="btn-group"><a href="./projects.html" class="btn">See all projects</a></div>
        </section>`;
} else {
    document.title = project.title + " | Angelo Howe";

    const links = project.links.map(l => `<a href="${l.url}"${linkTarget(l.url)} class="btn">${l.label}</a>`).join("");
    const facts = project.facts.map(f => `<div><dt>${f.label}</dt><dd>${f.value}</dd></div>`).join("");

    projectRoot.innerHTML = `
        <section class="case-hero">
            <a href="./projects.html" class="back-link"><i class="bx bx-left-arrow-alt"></i> All projects</a>
            <p class="case-meta reveal">${project.meta}</p>
            <h1 class="reveal">${project.title}</h1>
            <div class="hero-row reveal">
                <div class="hero-intro">
                    <p class="case-summary">${project.summary}</p>
                    <div class="btn-group">${links}</div>
                </div>
                <dl class="case-facts">${facts}</dl>
            </div>
        </section>

        <div class="case-cover reveal">
            <img src="${project.cover}" alt="${project.title}" style="object-position: ${project.coverPosition || "center 30%"};${project.coverRatio ? " aspect-ratio: " + project.coverRatio + ";" : ""}">
        </div>

        <div class="case-layout">
            ${indexHtml()}
            <div class="case-chapters">
                ${project.chapters.map(chapterHtml).join("")}
                ${sourcesHtml()}
            </div>
        </div>

        ${nextHtml()}`;

    setupTabs();
    setupIndex();
}
