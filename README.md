# The Missing Minute

**Every minute has a story. Every clue changes it.**

A daily detective game that runs inside a Reddit post (Devvit Web). Something happened; exactly sixty seconds are unaccounted for. Search the scene, question the people in it, thread contradictions on the wall, rebuild the minute, and name your theory. All stories are fiction.

## What is in the box

| | |
|---|---|
| Daily mystery | One case per UTC day, posted by the scheduler |
| Fourteen authored cases | Each with its own logic, scene art, cast, evidence graph and replay |
| Cold case archive | All cases playable from day one (moderators can seal the vault) |
| 14 quick cases | 30–90 seconds; three featured daily |
| Weekly mega mystery | Two weekly arcs: a brass token per case builds one overarching answer |
| Progression | Seven ranks, nine commendations, a forgiving streak |
| Community | Theory comment per post, daily evidence drop, honest aggregate stats, moderator-reviewed case ideas |

No external hosting, database or paid API. Sound is off until you turn it on.

## Requirements

Node 24 or newer, npm, and (for deployment) a Reddit account.

## Commands

```bash
npm install
npm run preview:local    # play in your browser at http://localhost:5199/splash.html (in-memory demo data, fake Reddit)
npm run build:demo       # build the standalone browser demo into dist/demo
npm run test             # unit and integration tests
npm run validate:cases   # content validator only
npm run test:types
npm run lint
npm run build
npm run check            # all of the above
npm run test:e2e         # real-browser suite: all cases, accessibility, keyboard (needs Google Chrome; or set E2E_CHANNEL=bundled with PLAYWRIGHT_BROWSERS_PATH to use Playwright's headless shell instead)
npm run record:demo      # re-records demo/missing-minute-demo.mp4 (needs Chrome and ffmpeg)
```

## Publish the browser demo on Vercel

Import the repository into Vercel or run `npx vercel deploy --prod` while signed in. The included `vercel.json` opens the case cover at `/`. The demo runs in the browser with simulated Reddit interactions and saves progress for the current tab. For Devpost, use the Vercel URL as an additional browser demo link alongside the Reddit interactive post and Devvit app listing.

## Upload and playtest on Reddit

```bash
npm run login            # opens Reddit to authorise the CLI
npm run deploy           # checks, then `devvit upload` (private; first run registers the app)
npm run dev              # `devvit playtest`: installs to a test subreddit and streams logs
```

Do **not** run `devvit publish` during the hackathon. Full steps, including where to find the two submission URLs, are in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Layout

```
src/shared     API contracts (never contain answers)
src/server     case content, engine, persistence, Reddit integration, routes
src/client     inline cover (splash) and expanded game (React + SVG + CSS)
test           vitest suites driving the real HTTP app; test/e2e drives a real browser
demo           captioned walkthrough video (spoilers for Case #001)
tools/preview  local browser harness (not shipped)
docs           architecture, authoring, privacy, deployment, submission
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Accessibility](docs/ACCESSIBILITY.md) and [blind playtest kit](docs/PLAYTEST.md)
- [Case authoring guide](docs/CASE_AUTHORING.md) and [backlog](docs/CASE_BACKLOG.md)
- [Privacy and data handling](docs/PRIVACY.md)
- [Deployment checklist](docs/DEPLOYMENT.md)
- [Hackathon submission, demo script and judging map](docs/SUBMISSION.md)

## Status

Built, type-checked, linted and tested. All fourteen cases have been exercised in the local browser harness. Devvit version 0.0.1 is installed in the public playtest community. See the [deployment checklist](docs/DEPLOYMENT.md) for live Reddit checks. [Play Case #001 on Reddit](https://www.reddit.com/r/the_missing_minut_dev/comments/1ye2kx2/the_missing_minute_001_the_vanishing_diamond/)

Licensed BSD-3-Clause (project scaffold from Reddit's `devvit-template-react`). Fonts: IBM Plex Sans, IBM Plex Mono, Newsreader (SIL OFL). All illustrations and stories are original.

<!-- about-the-author:start -->

<br />

<p align="center">
  <img src="https://raw.githubusercontent.com/ravindran-dev/ravindran-dev/main/assets/author-banner.svg" width="100%" alt="About the Author" />
</p>

<p align="center">
  <a href="https://github.com/ravindran-dev">
    <img src="https://avatars.githubusercontent.com/ravindran-dev?size=220" width="110" alt="Ravindran S" />
  </a>
</p>

<h3 align="center">Ravindran S</h3>

<p align="center">
  <b>AI &amp; ML Engineer · Linux Systems Builder · Full-Stack Developer</b><br />
  B.E. CSE (AI &amp; ML) at Chennai Institute of Technology, Chennai, India
</p>

<p align="center">
  I build keyboard-first Linux desktops, small and fast edge-AI models, and full-stack products.
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/ravindran-dev/ravindran-dev/main/assets/focus.svg" width="90%" alt="Linux and systems · Edge AI and ML · Full-stack · Open source (AWS s2n-tls contributor)" />
</p>

<p align="center">
  <img src="https://skillicons.dev/icons?i=py,cpp,rust,go,ts,react,fastapi,pytorch,linux,arch,docker,aws&theme=dark" alt="Python, C++, Rust, Go, TypeScript, React, FastAPI, PyTorch, Linux, Arch, Docker, AWS" />
</p>

<p align="center">
  <a href="https://ravindran-dev.github.io"><img src="https://img.shields.io/badge/Portfolio-ravindran--dev.github.io-7C3AED?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Portfolio" /></a>
  <a href="https://github.com/ravindran-dev"><img src="https://img.shields.io/badge/GitHub-ravindran--dev-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
  <a href="https://www.linkedin.com/in/ravindran-s-982702327"><img src="https://img.shields.io/badge/LinkedIn-Ravindran%20S-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <br />
  <a href="https://leetcode.com/u/ravindrans_dev/"><img src="https://img.shields.io/badge/LeetCode-ravindrans__dev-FFA116?style=for-the-badge&logo=leetcode&logoColor=111111" alt="LeetCode" /></a>
  <a href="https://stackoverflow.com/users/32134462/ravindran-s"><img src="https://img.shields.io/badge/Stack%20Overflow-Ravindran%20S-F58025?style=for-the-badge&logo=stackoverflow&logoColor=white" alt="Stack Overflow" /></a>
  <a href="mailto:ravindrans.dev@gmail.com"><img src="https://img.shields.io/badge/Email-ravindrans.dev%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
</p>

<p align="center">
  <sub>If this project helped you, a star on the repo means a lot.</sub>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/ravindran-dev/ravindran-dev/main/assets/footer.svg" width="100%" alt="" />
</p>

<!-- about-the-author:end -->
