# How much does it cost to replace a person in a video with AI?

<!-- answer -->
Replacing one whole person in a 10-second video with AI costs from **$0.20** (Viggle's API, for developers) to **$4.75** (oVideo) at about 720p; the cheapest website, with no code to write, is Artificial Studio at **$0.55**. [Twistavo](https://twistavo.com) publishes this free calculator and is one of the 12 tools it compares: 10 seconds cost **$3.99** on Twistavo, and 10 of the 11 others are cheaper. Every price was read on the tool's own pages on December 31, 2026.
<!-- /answer -->

**[Open the calculator](https://azeria-it.github.io/replace-person-in-video-cost-calculator/)**, or run `node cost.js 15`. No account, no dependency, MIT licence. The cheapest tool comes first, whoever makes it.

## How much for a 10, 30, 60 or 120-second video?

One whole person replaced, at about 720p, in US dollars before tax. Cheapest 10-second price first.

<!-- lengths -->
| Tool | 10 s | 30 s | 60 s | 120 s | Rate per second | Shortest bill | Longest clip | People at this rate | Source, read on |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Viggle Remake (API) | $0.20 | $0.60 | $1.20 | $2.40 | $0.02 | 4 s | 45 s | 4 | [docs.viggle.ai](https://docs.viggle.ai/v1/pricing), 2026-12-31 |
| Artificial Studio | $0.55 | $1.66 | $3.32 | $6.65 | 8 credits | 5 s | 30 s | 1 | [artificialstudio.ai](https://www.artificialstudio.ai/create/character-replace-video), 2026-12-31 |
| Pruna P-Video-2-Pro-Replace (API) | $1.00 | $3.00 | $6.00 | $12.00 | $0.10 | 1 s | 120 s | 2 | [pruna.ai](https://www.pruna.ai/p-video-2-pro-replace), 2026-12-31 |
| Viggle Remake (website) | about $1.25 | about $3.75 | about $7.49 | about $11.99 | about 1 credit | 5 s | 5 min | no limit stated | [viggle.ai](https://viggle.ai/tools/character-swap), 2026-12-31 |
| EZ Character | $1.29 | $3.86 | $5.40 | $10.80 | 9 credits | not stated | not stated | 3 | [ezcharacter.com](https://ezcharacter.com/character-swap), 2026-12-31 |
| Magic Hour Character Replace | $2.40 | $7.20 | $9.12 | $18.24 | 96 credits | 3 s | 30 s | 1 | [magichour.ai](https://magichour.ai/products/character-replace), 2026-12-31 |
| EaseGen | $2.83 | $4.58 | $6.79 | $12.24 | 17 credits | 2 s | 30 s | 1 | [easegen.ai](https://easegen.ai/ai-character-swap-video), 2026-12-31 |
| Revid Character Swap | $2.93 | $8.78 | $17.55 | $35.10 | 15 credits | 2 s | 120 s | 4 | [revid.ai](https://www.revid.ai/tools/character-swap), 2026-12-31 |
| Coura AI Character Swap | $2.97 | $8.91 | $13.46 | $26.91 | 30 credits | 3 s | 15 s | 1 | [coura.ai](https://coura.ai/ai-character-swap), 2026-12-31 |
| Mindface Video Character Swap | $3.00 | $5.65 | $10.90 | $20.00 | 10 credits | 5 s | 15 s | 1 | [mindface.ai](https://www.mindface.ai/pricing), 2026-12-31 |
| eroq Replace Pro | $3.10 | $9.09 | $16.45 | $29.48 | 30 credits | 2 s | 10 s | 4 | [eroq.ai](https://eroq.ai/tools/ai-character-swap), 2026-12-31 |
| Twistavo Scene Recast (ours) | $3.99 | $6.75 | $13.50 | $25.53 | 18 credits | 4 s | 120 s | 4 | [twistavo.com](https://twistavo.com/scene-recast-credit-cost), 2026-12-31 |
| oVideo Put Yourself In | $4.75 | $11.40 | $22.80 | $39.09 | 19 credits | 3 s | 15 s | 1 | [ovideo.io](https://ovideo.io/resources/pricing), 2026-12-31 |
<!-- /lengths -->

The price is the share of a purchase that the video uses, not what you pay the first time: that is in the next table. A video longer than the longest clip has to be cut, and the price is the total of its parts.

What changes the price, tool by tool:

<!-- notes -->
- Viggle Remake (API): For developers. The rate depends on the mode, not on the number of people. New accounts get 100 free credits, worth $1.
- Artificial Studio: PixVerse Swap replaces one person. For two to four people, MiniMax H3 Max Recast costs 60 credits a second and takes no single shot longer than 15 seconds.
- Pruna P-Video-2-Pro-Replace (API): For developers. One or two people at the same price. 1080p is upscaled from 768p.
- Viggle Remake (website): Estimate. The website shows the credits before each job and states no rate; its own examples come to 1 credit a second (116 credits for 1 min 56 s). It states no limit on people; its example has five.
- EZ Character: States no longest clip. Its length setting goes from 1 to 20 seconds, so a longer video may have to be cut.
- Magic Hour Character Replace: US prices. Takes up to three people with MiniMax H3; the pages we read do not say whether that changes the price.
- EaseGen: 20 free credits at sign-up, enough for 2 seconds at 480p.
- Revid Character Swap: Output size not stated. Its Pro mode costs 36 credits a second and Ultra 45. The page shows $39 next to a struck-through $99.
- Coura AI Character Swap: Output size not stated. One continuous shot with one person.
- Mindface Video Character Swap: Paid in Telegram Stars or USDT; the dollar prices are the approximate ones on its page. 50 free credits a day cover one 5-second swap.
- eroq Replace Pro: Adds one 10-credit picture per person, counted once here. It cuts a pasted link of up to 60 seconds into renders by itself. The first top-up bonus on the Plus pack is not counted.
- Twistavo Scene Recast: Same price for 1 to 4 people. Only 3 of our 8 member runs over 30 seconds finished between October 13 and December 26, 2026; a run that fails gives its credits back.
- oVideo Put Yourself In: Sells extra credit packs to subscribers; their price is not on the pages we read.
<!-- /notes -->

## What is the least I have to pay to replace a person in one video?

If you need a single 10-second clip, the first payment matters more than the rate.

<!-- first -->
| Tool | First payment | Kind | What it holds | Share used by 10 s |
| --- | --- | --- | --- | --- |
| Twistavo Scene Recast (ours) | $3.99 | monthly plan | 180 credits, 10 s | $3.99 |
| EaseGen | $4.99 | single payment | 300 credits, 17 s | $2.83 |
| EZ Character | $5 | single payment | 350 credits, 38 s | $1.29 |
| Mindface Video Character Swap | $5.99 | single payment | 200 credits, 20 s | $3.00 |
| Artificial Studio | $9 | monthly plan | 1,300 credits, 162 s | $0.55 |
| Coura AI Character Swap | $9.90 | monthly plan | 1,000 credits, 33 s | $2.97 |
| Viggle Remake (website) | $9.99 | monthly plan | 80 credits, 80 s | $1.25 |
| eroq Replace Pro | $9.99 | single payment | 1,000 credits, 33 s | $3.10 |
| Magic Hour Character Replace | $10 | single payment | 4,000 credits, 41 s | $2.40 |
| oVideo Put Yourself In | $10 | monthly plan | 400 credits, 21 s | $4.75 |
| Revid Character Swap | $39 | monthly plan | 2,000 credits, 133 s | $2.93 |
<!-- /first -->

A monthly plan renews until you cancel it. The two APIs are not in this table: Viggle and Pruna bill them by the second, without a plan, and Viggle's 100 free credits cover a first 50 seconds in `lite` mode.

## Which AI person swap charges by the second?

All 12 tools above do. Two print a price in dollars: Viggle's API ($0.02, $0.05 or $0.10 a second, by mode) and Pruna's API ($0.05 at 480p, $0.10 at 768p, $0.12 at 1080p). The others take credits, and a credit is not worth the same from one tool to the next.

<!-- second -->
In dollars, on the purchase you need for 10 seconds, one second costs $0.055 at Artificial Studio, about $0.125 at Viggle Remake (website), $0.129 at EZ Character, $0.240 at Magic Hour Character Replace, $0.283 at EaseGen, $0.293 at Revid Character Swap, $0.297 at Coura AI Character Swap, $0.300 at Mindface Video Character Swap, $0.300 at eroq Replace Pro, $0.399 at Twistavo Scene Recast and $0.475 at oVideo Put Yourself In.
<!-- /second -->

## How much does it cost to replace a person in a 15-second video?

<!-- fifteen -->
Between $0.30 and $7.13 for one person at about 720p. Cheapest first: Viggle Remake (API) $0.30, Artificial Studio $0.83, Pruna P-Video-2-Pro-Replace (API) $1.50, Viggle Remake (website) about $1.87, EZ Character $1.93, Magic Hour Character Replace $3.60, EaseGen $4.24, Revid Character Swap $4.39, Coura AI Character Swap $4.46, Mindface Video Character Swap $4.49, eroq Replace Pro $4.60, Twistavo Scene Recast $4.86 and oVideo Put Yourself In $7.13. On Twistavo, 15 seconds use 270 credits, or $4.86 of the $9 Basic plan.
<!-- /fifteen -->

## Which tool replaces a whole person, not only the face, for the lowest price?

- **If you can call an API:** Viggle Remake in its `lite` mode, $0.02 a second.
- **On a website:** Artificial Studio with PixVerse Swap, about $0.055 a second on its $9 monthly plan.
- **Without a subscription:** EZ Character, $5 once for 350 credits, about 38 seconds.

A face swap is another job: the hair, body and clothes stay those of the person filmed.

<!-- face -->
For 10 seconds: [HeyGen Face Swap (API)](https://www.heygen.com/tool/face-swap-video) $0.50, [Magic Hour Face Swap Video](https://docs.magichour.ai/api-reference/models.md) $0.75 and [Mindface Video Face Swap](https://www.mindface.ai/pricing) $1.50.
<!-- /face -->

## What does it cost to replace 2, 3 or 4 people in the same video?

At most of these tools the price does not change with the number of people. eroq adds 10 credits a person. Artificial Studio and oVideo move to a dearer mode.

<!-- people -->
| Tool | 2 people, 10 s | 3 people, 10 s | 4 people, 10 s | 4 people, 60 s |
| --- | --- | --- | --- | --- |
| Viggle Remake (API) | $0.20 | $0.20 | $0.20 | $1.20 |
| Pruna P-Video-2-Pro-Replace (API) | $1.00 | no | no | no |
| Viggle Remake (website) | about $1.25 | about $1.25 | about $1.25 | about $7.49 |
| EZ Character | $1.29 | $1.29 | no | no |
| Revid Character Swap | $2.93 | $2.93 | $2.93 | $17.55 |
| eroq Replace Pro | $3.20 | $3.30 | $3.40 | $16.72 |
| Twistavo Scene Recast (ours) | $3.99 | $3.99 | $3.99 | $13.50 |
| Artificial Studio | $4.15 | $4.15 | $4.15 | $24.00 |
| oVideo Put Yourself In | $7.25 | $7.25 | $7.25 | $34.80 |
<!-- /people -->

For five people, Viggle does it by API and on its website. From six to ten, only its API states it, in `agent` mode.

## Which tools take 60 or 120 seconds in one run?

You upload one file and get one file back, even if the tool works shot by shot.

<!-- onerun -->
- 60 seconds in one run: Viggle Remake (API) $6.00 in agent mode, Pruna P-Video-2-Pro-Replace (API) $6.00, Viggle Remake (website) about $7.49, Twistavo Scene Recast $13.50 and Revid Character Swap $17.55.
- 120 seconds in one run: Viggle Remake (website) about $11.99, Pruna P-Video-2-Pro-Replace (API) $12.00, Twistavo Scene Recast $25.53 and Revid Character Swap $35.10.
<!-- /onerun -->

Viggle's website goes up to 5 minutes. eroq cuts a pasted link of up to 60 seconds into renders of 10 seconds by itself. A stated length is not a promise: at Twistavo, only 3 of 8 member runs over 30 seconds finished between October 13 and December 26, 2026. A run that fails gives its credits back.

## Can I replace a person in a video for free?

For a few seconds, yes, on the pages read the same day:

- Viggle's API gives new accounts 100 credits, enough for 50 seconds in `lite` mode.
- Mindface gives 50 credits a day, enough for one 5-second swap.
- EZ Character makes a first clip of up to 5 seconds at 720p, without a card.
- Magic Hour makes a 3-second preview at 480p, without an account.
- EaseGen gives 20 credits at sign-up, enough for 2 seconds at 480p.
- Twistavo has no free video swap.

## How to use it

```bash
node cost.js 45 --people 2 --once
```

| Option | What it does |
| --- | --- |
| `45` | length of the video in seconds |
| `--people N` | number of people to replace |
| `--resolution N` | smallest output size: 480, 720 or 1080 |
| `--once` | no subscription: single payments and pay as you go only |
| `--one-run` | the whole video in one run, without cutting it |
| `--website` | leaves out the tools sold as an API |
| `--face` | adds the tools that change the face only |
| `--json` | prints JSON |

In your own code: `require('./calculator').compare(require('./prices.json').tools, { seconds: 45, people: 2 })`.

## How is the price calculated?

1. Seconds are rounded up, and each part is billed at least the tool's minimum.
2. Of the rates that fit your question, the calculator takes the one that uses the least.
3. It then takes the cheapest single plan or pack that holds those credits, billed monthly. If none does, it takes several of the same pack.
4. The price of the video is its share of that purchase: credits used × price ÷ credits bought.

## What this calculator does not tell you

- **Quality.** Nobody tested the results side by side here. A cheap swap you have to run three times costs three swaps.
- **Yearly prices.** Many plans cost less when you pay a year in advance.
- **Other limits.** Sound, watermark, file formats and free tries of 19 tools are in [ai-tool-pricing-2026](https://github.com/AZERIA-IT/ai-tool-pricing-2026).
- **Tools without a fixed public rate.** <!-- unrated -->
[Morphic Recast](https://morphic.com/docs/pricing/plans-and-credits) (charges an estimate of about 43.30 to 52.86 credits a second, then the actual cost, at most three times the estimate); [Krea Video Swap](https://www.krea.ai/apps/video-face-swap) (shows the compute units in the tool, before you swap); [Topview Body Swap](https://www.topview.ai/video-character-swap) (no rate on the pages we read); [VidGuy Character Swap](https://www.vidguy.ai/pricing.md) (no rate on the pages we read); [Media.io AI Character Swap](https://www.media.io/ai/ai-tools/ai-character-swap/ai-body-swap-video) (no rate on the pages we read).
<!-- /unrated -->
- **Platforms that rent open models to developers.** They are not covered. Some also bill this job by the second.
- **Tomorrow's prices.** `node check.js` reads the official pages again and tells which sentence has changed.

Only use photos and videos of people who said yes.

## Files

- [`prices.json`](prices.json): every rate, minimum, longest clip, number of people and plan, with the exact words and the address of the page they come from.
- [`calculator.js`](calculator.js): the calculation, the same for the page and the command line.
- [`cost.js`](cost.js), [`index.html`](index.html): the command line and the page.
- [`build.js`](build.js): writes the tables of this page from `prices.json`. [`test.js`](test.js): `node --test`.

A price is wrong or a tool is missing? Open an issue with the address of the official page.

## Licence

MIT, for the code and the data.
