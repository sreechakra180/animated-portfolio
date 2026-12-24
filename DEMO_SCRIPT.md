# Demo script: Animated Portfolio

Video: [DEMO_VIDEO.mp4](./DEMO_VIDEO.mp4) (52 s, Live Web)

| Time | On screen | Narration |
|---|---|---|
| 0:00-0:07 | Title card | Most portfolios look the same. This one uses motion to stay in your memory. |
| 0:07-0:17 | Architecture diagram | The pages are plain HTML. A small script creates the project pages, and one JavaScript file draws all effects. |
| 0:17-0:26 | The home page | The background is a canvas animation, drawn live in the browser. |
| 0:26-0:36 | The project pages | The overview groups the projects by topic, and each card opens its own page. |
| 0:36-0:44 | An effect in code | This is the glowing line on the project pages. I fixed a bug here that stopped it from drawing. |
| 0:44-0:52 | How to run and status | Many project pages still have the same short text. Real screenshots would make them stronger. |

<!-- detailed-video:start -->
## Detailed video

Video: [DEMO_VIDEO_DETAILED.mp4](./DEMO_VIDEO_DETAILED.mp4) (3:03, 1080p)

| Time | On screen | Narration |
|---|---|---|
| 0:00 | Sixty project pages. One small script | Each project is one line in a list. A Python script turns those lines into pages, so one change updates all of them. |
| 0:08 | The idea, on the live site | Recruiters look at a portfolio for a few seconds. This one tries to be remembered. |
| 0:14 | The idea, on the live site | The background is an animation, drawn live on a canvas. |
| 0:21 | A page for every project | The overview sorts the projects by topic. Each card opens a page of its own. |
| 0:27 | What it can do | These are the main features. Canvas effects written by hand. Text animation. |
| 0:33 | What it can do | Also: one page for each project. Pages created by a script. |
| 0:39 | Architecture | A small Python script creates the project pages. |
| 0:43 | Architecture | One JavaScript file holds all the effects, with GSAP for the movement. |
| 0:48 | Architecture | The result is plain files. No server is needed. |
| 0:52 | One run, step by step | Here is one run, step by step. The script creates the pages. The browser loads the effects. |
| 0:59 | One run, step by step | Then: cards open the project pages. |
| 1:03 | How the code is organised | The code has 4 main parts: home, projects, effects and generator. |
| 1:08 | How the code is organised | The best place to start reading is the first one. Its job: first page. |
| 1:14 | One list, many pages | Each project is one line in a list, with a title, a topic and a short text. |
| 1:19 | One list, many pages | The script puts them into a template and writes the files. To change the design, you change one place. |
| 1:26 | The glowing line | This effect draws a line around a card, and moves each point with random noise, so it looks electric. |
| 1:32 | The glowing line | I fixed a bug here that stopped it from drawing. |
| 1:36 | The project list | The list has about sixty projects. Each one is described in a single sentence. |
| 1:42 | The project list | That is quick to write. But a visitor cannot tell a finished project from an idea. |
| 1:47 | The shuffled title | The title mixes random signs before it shows the real letters. Each letter is its own small element, and a timer changes it twenty times a second. |
| 1:57 | Design choices | Why is it built this way? No framework, so it works on any web host. |
| 2:02 | Size and tools | It is built with HTML, JavaScript, Canvas, GSAP and Tailwind CSS. |
| 2:09 | Size and tools | In total, it has about 4,952 lines of code in 74 files. There are no automated tests yet. |
| 2:18 | What a reviewer should know | Most project pages use the same general text. They say innovative, but not what was built. |
| 2:24 | What a reviewer should know | One page claims ninety two percent accuracy. A number like that needs a link to the proof. |
| 2:30 | What a reviewer should know | The animations never stop, which costs battery. There should be a quiet mode for people who ask for less motion. |
| 2:37 | What a reviewer should know | There are no automated tests. A link checker would be the most useful one, because sixty pages are too many to check by hand. |
| 2:46 | Run it yourself | To run it yourself, there are two commands. You find them in the README. |
| 2:51 | Run it yourself | Its status today: completed, live tested. |
| 2:54 | Closing card | The effects already get attention. Now the content must keep it: better three projects with proof than fifty with a template. |

<!-- detailed-video:end -->
