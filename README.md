# Research Skyline

Type a researcher’s name for suggestions, submit an ORCID, or open a profile directly with an OpenAlex author ID or URL. Filter up to 30 candidates by institution or topic. Use the arrow keys and Enter to select a profile, or Escape to dismiss. Same-name profiles remain separate.

The landing city is illustrative. Each selected OpenAlex profile seeds its own tower positions, architectural details and sunrise palette. The homepage and all profiles share one sunset palette. Each paper has a stable facade finish, with cooler glass, warm masonry and darker metal tones. Glass reflects the sky on the sunlit side, and more rooms light up at sunset. Window patterns stay fixed during replay. Opening the same profile with unchanged data and settings reproduces the design.

The header switch remembers your theme in this browser. Sunrise appears on the left with a pale gold sun; sunset appears on the right with a deeper amber glow. The sun, backlit clouds, horizon haze and reflection stay fixed as buildings rise during replay.

Choose Signature, Art Deco, Glass or Curves above the poster. Each skyline uses every available silhouette before repeating: 44 in Signature, 13 in Art Deco or Glass, and 14 in Curves. Window spacing, horizontal bands and vertical fins vary by paper. Styles preserve paper positions and citation heights. Copy the browser address to share the researcher and style. Poster and replay exports also preserve the style.

## Run locally

Use Node.js 22 or newer. No frontend build step is required.

```powershell
npm ci
npm start
```

Open http://127.0.0.1:4173. Use `npm test` for the landmark selection tests. Internet access is required for OpenAlex.

## Language and public footer

The site, profiles, posters and replay labels are in English. Paper titles, researcher names, topics and affiliations stay as supplied by OpenAlex.

The coffee link and contact address stay hidden until configured. For local use, put `KEY=value` entries in `.env.local` beside `server.js` and restart Node. This file is ignored by Git. Server environment variables take precedence; configure them separately when deploying. Example PowerShell values (replace both before use):

```powershell
$env:KOFI_HANDLE = "yourProjectHandle"
$env:PUBLIC_CONTACT_EMAIL = "contact@your-project.example"
npm start
```

`KOFI_HANDLE` links to `https://ko-fi.com/<handle>` and takes precedence over the alternative `COFFEE_HANDLE` for Buy Me a Coffee. Handles and contact addresses are **public** via `/api/site`; never use a password, API token or private inbox. Check the public page and supporter receipts before sharing. No payment widget or tracking script is embedded.

Before public launch, confirm the privacy and terms drafts reflect your actual hosting logs, retention, contact channel, jurisdiction and content licenses. The copyright notice covers Research Skyline, not third-party research.

## Feedback and diagnostics

Set `PUBLIC_CONTACT_EMAIL` and restart the server to enable **Email feedback** in the footer. It opens a `mailto:` draft in the visitor's email app. No profile, logs or request IDs are automatically attached. The visitor reviews and sends it. Without an email app, the address is also available in the privacy notice.

Watch the `npm start` console for JSON lines. Match the `X-Request-Id` shown on failed API requests to `requestId` in the logs. `request` measures server response duration in milliseconds; `openalex` measures each upstream operation including JSON decoding. Searches and public profiles are cached in memory for five minutes; concurrent requests share pending lookups. `aborted` indicates an incomplete response, for example when typing a new search. These timings do not measure browser rendering.

The app writes JSON to stdout/stderr. Count `event=pageview` by `kind` (`home` or `profile`) for browser loads, not unique visitors. Count `event=download` by `kind` (`png`, `mp4`, `webm`) for download requests or successful share handoffs, not confirmed saves. A long-press image preview is a separate `preview` event. These browser events are best effort, not billing records.

For `/api/people`, compare `durationMs` by `searchMode` (`submit` or `suggest`), `inputLength` and `results`. Search text, affiliations, ORCIDs, OpenAlex IDs, raw URLs, IPs, imported content, captions and feedback are excluded from app logs. For `/api/skyline`, compare `durationMs` by `works`. Exclude aborted requests from completed-response percentiles.

Production uses Azure Monitor diagnostics on the dedicated Container Apps environment. Route only `ContainerAppConsoleLogs` to private Blob Storage, not HTTP logs. In `insights-logs-containerappconsolelogs`, UTC hourly blobs contain the JSON console messages. Filter by app name before counting; the route covers the entire environment. Limit log access to authorized operators since searches can contain personal data. A lifecycle rule schedules deletion of append and block blobs after 30 days since last modification. Review separate hosting logs and retention before changing providers.

## Deploy

Deploy this directory alone to a Node web service. Set the start command to `npm start`, `HOST` to `0.0.0.0`, `PORT` to the hosting provider's assigned port, and the health check path to `/health`. Set `OPENALEX_API_KEY` in the provider's secret settings for production API access. No credentials are sent to the browser. Use HTTPS for clipboard access. Configure request quotas at the hosting edge to match the OpenAlex plan. Only the listed public files are served.

### Azure Container Apps

Build the Dockerfile from this directory for Linux x86-64. It installs locked runtime dependencies and CJK fonts. Set `PUBLIC_ORIGIN` to the public HTTPS origin without a trailing slash for absolute 1200×630 social preview images. The image excludes `.env.local`; set `PUBLIC_CONTACT_EMAIL` separately and reference an Azure Container Apps secret for `OPENALEX_API_KEY`. Do not upload a source archive containing local settings.

Use a production-eligible subscription and a Consumption environment. Start with 0.25 vCPU, 0.5 GiB memory, 0–1 replicas, external HTTPS ingress targeting port 8080 and `/health` for HTTP readiness. Scale-to-zero can delay the first request. Image registry, build, traffic and logging charges can apply independently of the compute allowance.

## Data and interactions

- `GET /api/people?name=...` returns up to 30 researcher suggestions. Search by name or add an institution to narrow the results, for example `Geoffrey Hinton University of Toronto`. Full names take priority. The search checks current and past affiliations against the top ten matching OpenAlex institutions before applying the result limit. Confirm the researcher's OpenAlex ID, affiliation and publication count before selecting a profile.
- `GET /api/skyline?person=A...` pages through the chosen profile's records. More than 10,000 records require a configured OpenAlex key. Combine up to five comma-separated author IDs only after checking they refer to the same person. Records with the same work ID are counted once. Use review to exclude misattributions or duplicate versions. Statistics refer to the selection, not necessarily a full career.
- Choose **Import CSV** in the footer to load a UTF-8 CSV with `title,year,citations,topic` (optional topic, blank year allowed, nonnegative integer citations, up to 5,000 papers and 2 MB). Imports and edited captions stay in the tab. Download before leaving. Public links preserve author IDs, exclusions, featured picks, format, architecture and lighting, but not custom text. Very long selections may require downloading instead.
- Each profile features its three most cited papers by default, or all papers if fewer than three are available. Switch to Research journey or My own picks for a different selection. Numbers on the skyline match the poster reading list. Select a building, marker or topic-filtered publication to inspect its source. The profile URL reopens live data; the PNG captures the exact design and current selection.
- Replay or scrub through publication years with at least two distinct dated years. Replay and WebM reveal each building from base to roof at **current** citation heights, not historical citation counts. Reduced-motion playback steps through years without the wipe. Undated records appear last. PNG downloads always use the complete selected skyline.
- Save replay uses WebCodecs on HTTPS or localhost to encode timestamped frames as MP4 (AVC) or WebM (VP9), with a two-second final hold. Encoding time depends on hardware, not playback speed. Use PNG if neither codec is available.
- The interactive skyline, replay, downloaded PNGs and video frames include the `researchskyline.fun` watermark on the water so screenshots also show the site address.
- On iPhone or iPad, tap **Save image**, then **Save Image** in the system share sheet. If file sharing is unavailable, touch and hold the full-resolution preview to save it to Photos. Other devices keep the direct PNG download.
- For iPhone or iPad replays, wait for **Replay ready**, tap **Save to Photos**, then select **Save Video**. If sharing is unavailable, open the downloaded MP4 in Files and use **Share → Save Video**. WebM exports are files only.
- The playful profile label, featured-paper selection mode, data source and retrieval date stay in the studio rather than on the artwork.
- Copy caption creates a shareable summary from the selected years, OpenAlex topics and most cited work. The playful label describes the displayed sample, not a career assessment: up to three works get a trailhead, five or more topics without a majority get explorer, a majority topic gets specialist, and five or more publishing years otherwise get architect. Other selections get collection.
- Each tower has a fixed base plus a height proportional to citations within this skyline. One to four works get taller bases and a coastal grove. The source URL seeds the architecture. Lighting and format do not change citation counts.

## Future research areas

The current input is people only. A future field provider can return the same collection shape: `{name, url, source, date, total, works: [{title, url, year, count, topic}]}`. For AIOps, group papers by operational problem (observability, anomaly detection, diagnosis, remediation, evaluation). Within each district, place related approaches on the same street, order by year, and compare heights on one shared scale. Show uncertainty or overlapping classifications rather than inferring citations from proximity.
