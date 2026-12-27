# Research Skyline

**What would your research career look like as a city?** Each building is a paper. The more citations it has, the taller it rises.

[Build your skyline](https://researchskyline.fun/) · [Explore Geoffrey Hinton’s skyline](https://researchskyline.fun/?person=A5108093963&light=sunset&format=1500) · [Embed a card](#embed-a-card)

[![Geoffrey Hinton’s skyline growing from 1976 to 2026, one publication year at a time](./docs/hinton.gif)](https://researchskyline.fun/?person=A5108093963&light=sunset&format=1500)

Watch for the tallest tower in 2015: *Deep learning*. Replay adds papers by publication year using current citation counts, not historical counts. [View the still image](./docs/hinton-card.png).

## Build yours

1. Search [Research Skyline](https://researchskyline.fun/) by name, ORCID or OpenAlex ID. Check the affiliation and papers, or import a CSV that stays in your browser.
2. Pick a sunrise or sunset, choose an architectural style, and select the three papers you want to feature.
3. Share the link, download a PNG, or save a replay as MP4 or WebM in a supported browser. No account required.

## Six skylines of AI

Select a poster to explore its papers. Each city has its own height scale, so compare shapes rather than heights across cities.

| [Geoffrey Hinton](https://researchskyline.fun/?person=A5108093963&light=sunset&format=562.5) | [Fei-Fei Li](https://researchskyline.fun/?person=A5100450462&style=glass&light=sunrise&format=562.5) | [Yann LeCun](https://researchskyline.fun/?person=A5001226970&style=deco&light=sunrise&format=562.5) |
|:---:|:---:|:---:|
| [![Signature at sunset](./docs/hinton.jpg)](https://researchskyline.fun/?person=A5108093963&light=sunset&format=562.5) | [![Glass at sunrise](./docs/li.jpg)](https://researchskyline.fun/?person=A5100450462&style=glass&light=sunrise&format=562.5) | [![Art Deco at sunrise](./docs/lecun.jpg)](https://researchskyline.fun/?person=A5001226970&style=deco&light=sunrise&format=562.5) |
| **Demis Hassabis** | **Yoshua Bengio** | **Andrew Ng** |
| [![Curves at sunset](./docs/hassabis.jpg)](https://researchskyline.fun/?person=A5005349213&style=curves&light=sunset&format=562.5) | [![Glass at sunset](./docs/bengio.jpg)](https://researchskyline.fun/?person=A5086198262&style=glass&light=sunset&format=562.5) | [![Signature at sunrise](./docs/ng.jpg)](https://researchskyline.fun/?person=A5102617494&light=sunrise&format=562.5) |

Data: [OpenAlex](https://openalex.org/). Profiles can contain omissions or misattributions. These examples are independent visualizations, not endorsements.

## Embed a card

For a static card, upload your PNG to your repository and link it to your skyline. Here’s a working example:

```markdown
[![Geoffrey Hinton’s skyline](https://raw.githubusercontent.com/citesky/researchskyline/main/docs/hinton-card.png)](https://researchskyline.fun/?person=A5108093963)
```

**Live cards** are included in this source release, not yet on the hosted demo. On an updated installation, open a single public profile and choose **Embed card → Copy Markdown**. The image refreshes from OpenAlex without a scheduled GitHub Action. [Card options and caching](./docs/guide.md#live-cards).

## Run locally

With Node.js 22 or newer:

```sh
npm ci
npm start
```

Open [localhost:4173](http://127.0.0.1:4173). No frontend build required. Run `npm test` before submitting a change.

[Configuration and data guide](./docs/guide.md) · [Report a bug](https://github.com/citesky/researchskyline/issues) · [Support Research Skyline](https://ko-fi.com/researchskyline) · [MIT license](./LICENSE)
