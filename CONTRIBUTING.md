# Contributing to Research Skyline

For a bug, [open an issue](https://github.com/citesky/researchskyline/issues) with steps to reproduce, expected and actual behavior, browser and device. A public OpenAlex example or a small synthetic CSV helps. Never post private records, credentials, unredacted logs or `.env.local`.

## Test a change

1. Fork the repository and create a branch for one change.
2. With Node.js 22 or newer, run `npm ci`, then `npm start`.
3. Open [a sample skyline](http://127.0.0.1:4173/?person=A5108093963). For visual changes, check sunrise and sunset on both narrow and wide screens. Confirm replay and PNG export still work.
4. Run `npm test`. Add a focused regression test for a bug fix. Keep tests independent of live OpenAlex data.

In your pull request, describe the problem, the change and how you verified it. Include before-and-after screenshots for visual changes. When changing the renderer, check that changing styles preserves paper positions and citation heights. See the [project guide](./docs/guide.md) for configuration and data behavior.
