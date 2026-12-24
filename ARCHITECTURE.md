# Architecture: Animated Portfolio

## Overview

Most portfolios look the same, so visitors forget them quickly. A portfolio with canvas effects and a page for every project.

## Diagram

```mermaid
flowchart LR
  n0["gen_projects.py<br/><small>Creates pages</small>"]
  n1["HTML pages<br/><small>About 70</small>"]
  n2["vfx.js<br/><small>Canvas effects</small>"]
  n3["GSAP<br/><small>Motion</small>"]
  n4["Browser<br/><small>No server needed</small>"]
  n0 --> n1
  n1 --> n2
  n1 --> n3
  n2 --> n4
  n3 --> n4
```

## Components

| Component | Location | Responsibility |
|---|---|---|
| Home | `index.html` | First page |
| Projects | `projects.html` | Overview |
| Effects | `vfx.js` | Animations |
| Generator | `gen_projects.py` | Creates project pages |

## Data flow

1. The script creates the pages
2. The browser loads the effects
3. Cards open the project pages

## Key design decisions

- No framework, so it works on any web host

## Limitations and current status

**Status:** Completed - live tested

- Many project pages are templates with general text
