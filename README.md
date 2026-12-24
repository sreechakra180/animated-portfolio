# Animated Portfolio

A portfolio with canvas effects and a page for every project.

<!-- demo:start -->
[![Watch the demo of Animated Portfolio](./demo-thumbnail.jpg)](https://drive.google.com/file/d/1Smm34xQj3mpMJKMYrnynBZueIN6PUMEn/view)

**[Watch the video on Google Drive](https://drive.google.com/file/d/1Smm34xQj3mpMJKMYrnynBZueIN6PUMEn/view)** (3:03, AI voice) · [Architecture](./ARCHITECTURE.md) · [Narration script](./DEMO_SCRIPT.md)

**Status:** Completed - live tested
<!-- demo:end -->

## The problem

Most portfolios look the same, so visitors forget them quickly.

## What it does

- Canvas effects written by hand
- Text animation
- One page for each project
- Pages created by a script

## How it works

```mermaid
flowchart LR
    n00["gen_projects.py<br/>Creates pages"]
    n10["HTML pages<br/>About 70"]
    n20["vfx.js<br/>Canvas effects"]
    n21["GSAP<br/>Motion"]
    n30["Browser<br/>No server needed"]
    n00 --> n10
    n10 --> n20
    n10 --> n21
    n20 --> n30
    n21 --> n30
```

## Components

| Part | Where | What it does |
|---|---|---|
| Home | `index.html` | First page |
| Projects | `projects.html` | Overview |
| Effects | `vfx.js` | Animations |
| Generator | `gen_projects.py` | Creates project pages |

## Design decisions

- No framework, so it works on any web host

## Run it

```
python -m http.server 8000
Open http://localhost:8000
```

## Built with

HTML, JavaScript, Canvas, GSAP, Tailwind CSS

## Known limits

- Many project pages are templates with general text
