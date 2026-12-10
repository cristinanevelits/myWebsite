# Portfolio Website

A portfolio website for applications to Master of Science in Engineering programs (mechanical, civil and aerospace).

## About

I am finishing a Master of Architecture. In studio, my work has moved toward architectural technologies and robotic fabrication. This portfolio presents that work for an engineering audience, with an emphasis on computation, structure, fabrication processes and measurable results.

## The site

A single static page, with no build step and no dependencies.

- **Top bar:** name, plus three tabs: Projects, About, Skills.
- **Header:** a 3D concept matrix in the spirit of Obsidian's graph view, turning slowly on its own.
  - White nodes for skill areas and projects; a grabbed or selected node turns blue.
  - Drag to orbit, shift-drag (or two fingers) to pan, scroll or pinch to zoom, drag a node to move it, double-click (or *Fit*) to reset.
  - Click an area to list the projects that cover it. Click a project to open it.
- **Projects:** a drop-down list. Each project opens to a sticky description beside a grouped grid of 10–15+ images and autoplaying videos.
  - Hovering a tile lays a flat grey veil over it; nothing moves or resizes.
  - Clicking a tile opens a full-screen viewer that scrolls through all the project's media in order; captions appear only there. Arrow keys step, Esc closes.
- **About:** header is a photo carousel (auto-advancing, pauses on hover). Text on the left; a sidebar of education, experience and extra training from the resume on the right.
- **Skills:** no header. Three counters (introduced+, proficient+, expert) filter the list; each skill is a row of three cells that light up to its level, with a cascade when the tab opens. Resume download beside the title.

Layout references: code.algorithmicdesign.net (archive-like index, code-style titles), muromurostudio.com (minimal numbered list, caps labels), adrianadonca.com (description beside a grouped image grid), and the studio design-systems site (ABC Areal, cobalt and embroidery-red palette).

## The Markov chain

The concept matrix is a Markov chain over its nodes (`js/markov.js`).

- **Steps:** selecting a node, opening a project or clicking a topic chip counts a visit, plus a transition from the previous step in the same session.
- **Transitions:** the matrix's own links act as a prior; counted transitions add to them; a small teleport term keeps every node reachable.
- **Pull:** each node's share of the chain's stationary distribution. Nodes never change size; instead a blue walker roams the chain by its probabilities, lingers longer at nodes with more pull, and gently draws nearby nodes toward itself. Node cards show the pull and the most likely next steps.
- **Privacy:** only node ids are recorded. No cookies, IPs or personal data.

**Local vs shared.** With `CHAIN.endpoint` empty in `js/data.js`, each visitor's clicks only shape their own matrix (stored in their browser). To pool everyone's clicks, deploy `server/chain-worker.js` (a Cloudflare Worker with one KV store; steps in `server/wrangler.toml`) and put its URL in `CHAIN.endpoint`.

## Run it

ES modules need a local server, not `file://`:

```
python3 serve.py        # no-cache preview server; or: python3 -m http.server 8123
```

Then open http://127.0.0.1:8123.

## Replacing the placeholders

All content is in `js/data.js`:

- **`PROJECTS`:** title, year, discipline, summary, details, specs, `topics` (ids from `TOPICS`, which also draw the project's links on the map) and `media`.
  - Each item is `{ type: 'image' | 'video', src, poster, aspect, group, caption }`, optionally `wide: true` or `full: true`. With `src: null` it draws a placeholder frame.
  - `group` labels sections of the grid (e.g. Process, Prototypes, Results). Videos should be muted-friendly `.mp4`; they autoplay and loop.
  - Put files in `assets/` and set `src: 'assets/…'`.
- **`TOPICS` / `EDGES`:** the map's nodes and topic-to-topic links.
- **`SKILLS`:** `[name, level]` with level 1 introduced, 2 proficient, 3 expert.
- **`ABOUT`:** lead line, paragraphs, `education` / `experience` / `training` (shown as "Extra training") entries, and `gallery` (the About carousel, `{ src, caption }`).
- **Resume:** save the PDF as `assets/resume.pdf` (the path is `PERSON.resume`).

## Files

- `index.html`: page structure
- `css/style.css`: styles (very dark grey, ABC Areal + Areal Mono)
- `js/data.js`: all content
- `js/graph.js`: the 3D concept matrix (canvas, force layout, orbit, pan, zoom, select)
- `js/markov.js`: the Markov chain behind the matrix (counts, transition matrix, stationary distribution)
- `server/`: optional Cloudflare Worker that pools chain counts across visitors
- `js/main.js`: tabs, project list and media grid, full-screen viewer, about, skills
- `fonts/`: ABC Areal and Areal Mono (Dinamo). Check that the licence covers web use before publishing.

## Roadmap

1. **README:** project overview (this file)
2. **Site:** layout, concept matrix, tabs (done, with placeholders)
3. **Content:** real projects, images, captions and the resume PDF
