# How much does it cost to replace a person in a video with AI?

<!-- answer -->
Replacing one whole person in a 10-second video with AI costs from **$0.20** (Viggle's API, for developers) to **$4.75** (oVideo) at about 720p. On a website, with no code to write, the cheapest printed rate is that of Artificial Studio, **$0.55**; Viggle's website prints no rate and comes to about $0.50 in its own tests. [Twistavo](https://twistavo.com) publishes this free calculator and is one of the 12 tools it compares: 10 seconds cost **$3.99** on Twistavo, and 10 of the 11 others are cheaper. Every price was read on the tool's own pages on January 1, 2027.
<!-- /answer -->

**[Open the calculator](https://azeria-it.github.io/replace-person-in-video-cost-calculator/)**, or run `node cost.js 15`. No account, no dependency, MIT licence. The cheapest tool comes first, whoever makes it.

## How much for a 10, 30, 60 or 120-second video?

One whole person replaced, at about 720p, in US dollars before tax. Cheapest 10-second price first.

<!-- lengths -->
Each name links to the official page that gives the rate, read on January 1, 2027.

| Tool | 10 s | 30 s | 60 s | 120 s | Rate per second | Longest clip | Most people |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Viggle (API)](https://docs.viggle.ai/v1/pricing) | $0.20 | $0.60 | $1.20 | $2.40 | $0.02 | 60 s | 10 |
| [Pruna (API)](https://docs.api.pruna.ai/guides/models/p-video-replace) | $0.30 | $0.90 | $1.80 | $3.60 | $0.03 | 120 s | 3 |
| [Viggle (website)](https://viggle.ai/tools/character-swap) | ~$0.50 | ~$1.50 | ~$3.00 | ~$5.99 | ~0.4 credit | 300 s | 8 |
| [Artificial Studio](https://www.artificialstudio.ai/create/character-replace-video) | $0.55 | $1.66 | $3.32 | $6.65 | 8 credits | 30 s | 4 |
| [EaseGen](https://easegen.ai/ai-character-swap-video) | $0.67 | $2.00 | $3.99 | $4.32 | 4 credits | 30 s | 1 |
| [EZ Character](https://ezcharacter.com/character-swap) | $1.29 | $3.86 | $5.40 | $10.80 | 9 credits | not stated | 3 |
| [Magic Hour](https://magichour.ai/products/character-replace) | $2.40 | $7.20 | $9.12 | $18.24 | 96 credits | 60 s | 3 |
| [Revid](https://www.revid.ai/tools/character-swap) | $2.93 | $8.78 | $17.55 | $35.10 | 15 credits | 120 s | 4 |
| [Coura](https://coura.ai/ai-character-swap) | $2.97 | $8.91 | $13.46 | $26.91 | 30 credits | 15 s | 1 |
| [Mindface](https://www.mindface.ai/pricing) | $3.00 | $5.65 | $10.90 | $20.00 | 10 credits | 15 s | 1 |
| [eroq](https://eroq.ai/tools/ai-character-swap) | $3.10 | $9.09 | $16.45 | $29.48 | 30 credits | 10 s, or 60 s from a link | 4 |
| [Twistavo (ours)](https://twistavo.com/scene-recast-credit-cost) | $3.99 | $6.75 | $13.50 | $25.53 | 18 credits | 120 s | 4 |
| [oVideo](https://ovideo.io/resources/pricing) | $4.75 | $11.40 | $22.80 | $39.09 | 19 credits | 30 s | 4 |
<!-- /lengths -->

The price is the share of a purchase that the video uses, not what you pay the first time: that is in the next table. It is the price of the cheapest mode that fits; when that mode stops before the end of your video, the price is the total of its parts. "Longest clip" and "Most people" are what the tool states for one run in any of its modes, sometimes a dearer one. "~" marks an estimate.

What changes the price, tool by tool:

<!-- notes -->
- Viggle Remake (API): For developers. The rate depends on the mode, not on the number of people. New accounts get 100 free credits, worth $1. Video Remix costs less, $0.01 a second per person, but Viggle advises Remake to keep the scene of your video.
- Pruna (API): For developers. P-Video-Replace is its faster and cheaper model, for one to three people, and states no longest clip. Pruna advises P-Video-2-Pro-Replace for new work: one or two people, 1 to 120 seconds, $0.10 a second at 768p.
- Viggle (website): Estimates. The website shows the credits before each job and prints no rate; these come from the tests on its own page. One person: Mix V5, 2 credits for 6 seconds and 6 credits for 15 seconds. Several people, or one long run: Remake, 1 credit a second (116 credits for 1 min 56 s with five people). Mix V5 also takes up to five people: a clip of 6 to 8 seconds with two cost 4 credits.
- Artificial Studio: PixVerse Swap replaces one person. For two to four people, MiniMax H3 Max Recast costs 60 credits a second and takes no single shot longer than 15 seconds. Sells extra credit packs to subscribers.
- EaseGen: 20 free credits at sign-up, enough for 5 seconds. 720p is the only output size.
- EZ Character: States no longest clip. Its length setting goes from 1 to 20 seconds, so a longer video may have to be cut.
- Magic Hour Character Replace: US prices. Its website takes 3 to 30 seconds; its API takes up to 60 with Wan Animate, at the same rate. Up to three people with MiniMax H3; the pages we read do not say whether that changes the price.
- Revid Character Swap: Output size not stated. Its Pro mode costs 36 credits a second and Ultra 45. The page shows $39 next to a struck-through $99. Elite is offered to subscribers. One-time packs start at $49, but a paid plan is needed to download a video.
- Coura AI Character Swap: Output size not stated. One continuous shot with one person.
- Mindface Video Character Swap: Paid in Telegram Stars or USDT; the dollar prices are the approximate ones on its page. 50 free credits a day cover one 5-second swap.
- eroq Replace Pro: Adds one 10-credit picture per person, counted once here. It cuts a pasted link of up to 60 seconds into renders of 10 seconds by itself and joins them in its editor. The first top-up bonus on the Plus pack is not counted.
- Twistavo Scene Recast: Same price for 1 to 4 people. Without a subscription, the smallest payment is $19. Only 3 of our 8 member runs over 30 seconds finished between October 13 and December 26, 2026; a run that fails gives its credits back.
- oVideo Put Yourself In: Sells extra credit packs to subscribers; their price is not on the pages we read.
<!-- /notes -->

## What is the least I have to pay to replace a person in one video?

<!-- lowest -->
Nothing, if you accept a watermark: Viggle's Mix replaces one person with free credits that come back every day; how many seconds they cover is not stated. Of the tools in this table, the lowest first payment is $3.99 at Twistavo (ours), but it is a monthly plan and 10 seconds use all of it, so a second try costs more. The smallest single payment is $4.99 at EaseGen, then $5 at EZ Character. Ours is $19, the highest of the 6 single payments.
<!-- /lowest -->

What you pay first for one 10-second clip, lowest first:

<!-- first -->
| Tool | First payment | Kind | What it holds | Share used by 10 s |
| --- | --- | --- | --- | --- |
| Twistavo (ours) | $3.99 | monthly plan | 180 credits, 10 s | $3.99 |
| EaseGen | $4.99 | single payment | 300 credits, 75 s | $0.67 |
| EZ Character | $5 | single payment | 350 credits, 38 s | $1.29 |
| Mindface | $5.99 | single payment | 200 credits, 20 s | $3.00 |
| Artificial Studio | $9 | monthly plan | 1,300 credits, 162 s | $0.55 |
| Coura | $9.90 | monthly plan | 1,000 credits, 33 s | $2.97 |
| Viggle (website) | $9.99 | monthly plan | 80 credits, ~200 s | ~$0.50 |
| eroq | $9.99 | single payment | 1,000 credits, 33 s | $3.10 |
| Magic Hour | $10 | single payment | 4,000 credits, 41 s | $2.40 |
| oVideo | $10 | monthly plan | 400 credits, 21 s | $4.75 |
| Revid | $39 | monthly plan | 2,000 credits, 133 s | $2.93 |
<!-- /first -->

A monthly plan renews until you cancel it. The two APIs are not in this table: Viggle and Pruna bill them by the second, without a plan. We did not find their smallest top-up. Viggle's 100 free credits cover a first 50 seconds in `lite` mode.

## Which AI person swap charges by the second?

<!-- dollars -->
All 12 tools above do. Two print a price in dollars per second: Viggle's API ($0.02 in lite, $0.05 in planner (default) and $0.10 in agent) and Pruna's API ($0.03 at 720p and $0.06 at 1080p with P-Video-Replace; $0.05 at 480p, $0.10 at 768p and $0.12 at 1080p with P-Video-2-Pro-Replace). The others take credits, and a credit is not worth the same from one tool to the next.
<!-- /dollars -->

<!-- second -->
In dollars, on the purchase you need for 10 seconds, one second costs about $0.050 at Viggle (website), $0.055 at Artificial Studio, $0.067 at EaseGen, $0.129 at EZ Character, $0.240 at Magic Hour, $0.293 at Revid, $0.297 at Coura, $0.300 at Mindface, $0.300 at eroq, $0.399 at Twistavo and $0.475 at oVideo.
<!-- /second -->

## How much does it cost to replace a person in a 15-second video?

<!-- fifteen -->
Between $0.30 and $7.13 for one person at about 720p. Cheapest first: Viggle (API) $0.30, Pruna (API) $0.45, Viggle (website) about $0.75, Artificial Studio $0.83, EaseGen $1.00, EZ Character $1.93, Magic Hour $3.60, Revid $4.39, Coura $4.46, Mindface $4.49, eroq $4.60, Twistavo $4.86 and oVideo $7.13. On Twistavo, 15 seconds use 270 credits, or $4.86 of the $9 Basic plan.
<!-- /fifteen -->

## Which tool replaces a whole person, not only the face, for the lowest price?

<!-- cheapest -->
- **If you can call an API:** Viggle, in lite mode, at $0.02 a second.
- **On a website:** Artificial Studio, with PixVerse Swap, at about $0.055 a second on its $9 monthly plan. Viggle's Mix V5 may cost a little less, but its website prints no rate.
- **On a website, without a subscription:** EaseGen, $4.99 once for 300 credits, about 75 seconds.
<!-- /cheapest -->

A face swap is another job: the hair, body and clothes stay those of the person filmed.

<!-- face -->
For 10 seconds: [HeyGen Face Swap (API)](https://www.heygen.com/tool/face-swap-video) $0.50, [Magic Hour Face Swap Video](https://docs.magichour.ai/api-reference/models.md) $0.75 and [Mindface Video Face Swap](https://www.mindface.ai/pricing) $1.50.
<!-- /face -->

## What does it cost to replace 2, 3 or 4 people in the same video?

At most of these tools the price does not change with the number of people. eroq adds 10 credits a person. Viggle's website, Artificial Studio and oVideo move to a dearer mode.

<!-- people -->
| Tool | 2 people, 10 s | 3 people, 10 s | 4 people, 10 s | 4 people, 60 s |
| --- | --- | --- | --- | --- |
| Viggle (API) | $0.20 | $0.20 | $0.20 | $1.20 |
| Pruna (API) | $0.30 | $0.30 | no | no |
| Viggle (website) | ~$1.25 | ~$1.25 | ~$1.25 | ~$7.49 |
| EZ Character | $1.29 | $1.29 | no | no |
| Revid | $2.93 | $2.93 | $2.93 | $17.55 |
| eroq | $3.20 | $3.30 | $3.40 | $16.72 |
| Twistavo (ours) | $3.99 | $3.99 | $3.99 | $13.50 |
| Artificial Studio | $4.15 | $4.15 | $4.15 | $24.00 |
| oVideo | $7.25 | $7.25 | $7.25 | $34.80 |
<!-- /people -->

Magic Hour has no row here: it takes up to three people, but its pages do not say whether that changes the price.

For five people, Viggle does it by API and on its website. For more, its API states up to ten in `agent` mode, and its website up to eight with Multi-Track, without a printed price.

## Which tools take 60 or 120 seconds in one run?

You upload one file and get one file back, even if the tool works shot by shot.

<!-- onerun -->
- 60 seconds in one run: Viggle (API) $6.00 in agent mode, Pruna (API) $6.00, Viggle (website) about $7.49, Magic Hour $9.12 by its API, Twistavo $13.50 and Revid $17.55.
- 120 seconds in one run: Viggle (website) about $11.99, Pruna (API) $12.00, Twistavo $25.53 and Revid $35.10.
<!-- /onerun -->

Viggle's website goes up to 5 minutes. eroq takes a pasted link of up to 60 seconds, about $16.45: it cuts it into renders of 10 seconds by itself and joins them in its editor. Pruna's cheaper model, at $0.03 a second, states no longest clip. A stated length is not a promise: at Twistavo, only 3 of 8 member runs over 30 seconds finished between October 13 and December 26, 2026. A run that fails gives its credits back.

## Can I replace a person in a video for free?

For a few seconds, yes, on the pages read the same day:

- Viggle's Mix replaces one person from one photo, with free credits that come back every day, a watermark and no commercial use. Its pages do not say how many seconds that covers.
- Viggle's API gives new accounts 100 credits, enough for 50 seconds in `lite` mode.
- Mindface gives 50 credits a day, enough for one 5-second swap at 720p, without a watermark.
- EZ Character makes a first clip of up to 5 seconds at 720p, without a card.
- Magic Hour makes 3-second previews at 480p, three a day, without an account.
- EaseGen gives 20 credits at sign-up, enough for 5 seconds at 720p, without a watermark.
- Not enough for a swap: the free plan of Artificial Studio shows 20 credits, and its shortest swap costs 30; eroq gives 40, and its shortest render costs 70 with the picture.
- Twistavo and oVideo have no free video swap.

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
5. The same rule applies to every tool, ours included. Welcome offers, first-purchase bonuses, automatic top-up discounts and free credits are left out for all of them.

## What this calculator does not tell you

- **Quality.** Nobody tested the results side by side here. A cheap swap you have to run three times costs three swaps.
- **Yearly prices.** Many plans cost less when you pay a year in advance.
- **Other limits.** Sound, watermark, file formats and free tries of 19 tools are in [ai-tool-pricing-2026](https://github.com/AZERIA-IT/ai-tool-pricing-2026).
- **Tools without a fixed public rate.** <!-- unrated -->
[Morphic](https://morphic.com/docs/pricing/plans-and-credits) (its rates depend on the plan: 280 to 320 credits for 10 seconds at 720p with Kling 4.0 Edit, for 1 to 10 people; Morphic Recast, up to 5 minutes, charges an estimate of about 43.30 to 52.86 credits a second, then the actual cost); [Krea Video Swap](https://www.krea.ai/apps/video-face-swap) (shows the compute units in the tool, before you swap); [Topview Body Swap](https://www.topview.ai/video-character-swap) (no rate on the pages we read); [VidGuy Character Swap](https://www.vidguy.ai/pricing.md) (no rate on the pages we read); [Media.io AI Character Swap](https://www.media.io/ai/ai-tools/ai-character-swap/ai-body-swap-video) (no rate on the pages we read).
<!-- /unrated -->
- **General video models.** Runway Aleph, Kling and Higgsfield Genjutsu can also change a person in a video. They are not covered.
- **Platforms that rent open models to developers.** They are not covered. Some also bill this job by the second.
- **Tomorrow's prices.** `node check.js` reads the official pages again and tells which sentence has changed.

Only use photos and videos of people who said yes.

## Files

- [`prices.json`](prices.json): the rates, minimums, longest clips, numbers of people and plans used here, with the exact words and the address of the page they come from.
- [`calculator.js`](calculator.js): the calculation, the same for the page and the command line.
- [`cost.js`](cost.js), [`index.html`](index.html): the command line and the page.
- [`build.js`](build.js): writes the tables of this page from `prices.json`. [`test.js`](test.js): `node --test`.

A price is wrong or a tool is missing? Open an issue with the address of the official page.

## Corrections

**January 1, 2027, prices of the new year.** We read every price again. One tool changed: EaseGen now costs 4 credits a second at 720p, instead of 17, so 10 seconds cost $0.67 instead of $2.83. It takes clips of 4 to 30 seconds and no longer offers 480p and 580p.

**December 31, 2026, second reading of every page.** The first version was unfair to four tools:

- Pruna: 10 seconds cost $0.30 with its cheaper model, P-Video-Replace. We gave $1.00, the price of its newer one.
- Viggle: its website also has Mix V5, about $0.50 for 10 seconds, and a free Mix with a watermark. We gave only Remake, about $1.25.
- Magic Hour: its API takes up to 60 seconds in one run. We said 30.
- HeyGen: its face swap takes several faces at once. We said one.

The longest clip and the number of people are now the maximum of each tool, not those of its cheapest mode.

## Licence

MIT, for the code and the data.
