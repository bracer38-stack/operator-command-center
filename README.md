# Operator Command Center — AI Video Production Pipeline

Turns a short marketing brief into a complete, production-ready AI video package:
full scene-by-scene storyboard, per-tool cinematic AI prompts (Veo, Sora, Runway,
Kling, Pika, Luma), a voiceover script with delivery direction, a shot list,
an SRT subtitle file, and platform-native marketing/SEO copy.

## How it works

1. You provide a **brief**: objective (e.g. `product_sales`, `fitness`, `luxury_commercial`),
   platform (e.g. `instagram_reels`, `tv_commercial`), brand, product, audience, and benefits.
2. The pipeline resolves:
   - **Aspect ratio & duration** from the target platform (`src/data/platforms.ts`)
   - **Narrative structure** (Hook → Problem → Solution → Benefits → Proof → CTA, trimmed per
     objective) and required shot coverage from the objective (`src/data/objectives.ts`)
3. It generates one **scene** per narrative beat, each with location, time of day, camera
   angle/lens/movement, lighting, mood, color palette, wardrobe, props, action, voiceover,
   SFX, music, transition, a generic cinematic AI prompt, a negative prompt, and prompts
   tailored to each generation tool's dialect (`src/generators/`).
4. It assembles a full **production package**: storyboard, shot list, voiceover script,
   SRT subtitles, marketing/SEO copy, and a suggested FFmpeg command to stitch the final cut.

## Usage

```bash
npm install
npm run build
node dist/cli.js examples/brief.sample.json
# or during development:
npm run dev -- examples/brief.sample.json
```

This writes to `output/<project-name>/`:

- `production-package.json` — the full structured package
- `storyboard.md` — full scene-by-scene breakdown with all AI tool prompts
- `shot-list.md`
- `voiceover-script.md`
- `marketing-seo.md` — YouTube title/description, hashtags, captions per platform, thumbnail concept
- `subtitles.srt`

### Writing a brief

See `examples/brief.sample.json`. Required fields: `projectName`, `objective`, `platform`,
`brandName`, `product`. Optional: `targetAudience`, `keyBenefits`, `proofPoint`, `tone`, `callToAction`,
`durationSecondsOverride`, `aspectRatioOverride`, `wardrobeNotes`, `locationNotes`, `musicNotes`.

Use `proofPoint` for a claim you can back up, such as `"Rated 4.8 stars by 2,000 customers."` It becomes
the voiceover line for the Proof scene. Without it, that scene uses a neutral line that makes no claim.

Supported objectives: `product_sales`, `brand_awareness`, `app_demo`, `educational`,
`podcast_promo`, `social_ad`, `luxury_commercial`, `real_estate`, `fitness`, `fashion`,
`testimonial`, `tutorial`.

Supported platforms: `instagram_reels`, `tiktok`, `youtube_shorts`, `linkedin`, `facebook`,
`pinterest`, `website_hero`, `google_play`, `app_store`, `tv_commercial`.

## YouTube skills

`.claude/skills/` holds twelve Claude skills for running a YouTube channel: `/yt-script`, `/yt-hook`,
`/yt-title`, `/yt-thumb`, `/yt-shorts`, `/yt-seo`, `/yt-reply`, `/yt-retention`, `/yt-ideas`, `/yt-stats`,
`/yt-plan` and `/yt-human`. Open a new Claude Code session in this project to use them.

- They are copied unmodified from [pedrambuilds/youtube-agent-skill](https://github.com/pedrambuilds/youtube-agent-skill)
  (MIT) at commit `81ff0e0`. They do not update themselves; review changes before copying a newer version.
- The scripts need Python 3. `/yt-thumb` and `/yt-shorts` also need FFmpeg.
- `/yt-reply`, `/yt-retention`, `/yt-stats` and `/yt-plan` need Claude connected to your own Chrome.
- Your voice, channel and retention notes are saved in `~/.claude/youtube/`, outside this repository.

## Development

```bash
npm run typecheck
npm test
```

## Project layout

```
src/
  types.ts                  Core data model (VideoBrief, Scene, ProductionPackage, ...)
  data/objectives.ts         Per-objective narrative beats, mood, coverage requirements
  data/platforms.ts          Per-platform aspect ratio, duration, pacing, caption style
  generators/promptEngine.ts Cinematic base prompt + per-tool (Veo/Sora/Runway/Kling/Pika/Luma) formatting
  generators/sceneBuilder.ts Scene-by-scene breakdown generation
  generators/voiceover.ts    Voiceover script + delivery direction
  generators/marketingCopy.ts SEO/social copy generation
  generators/shotList.ts     Shot list derivation
  generators/subtitles.ts    SRT subtitle cue generation
  pipeline.ts                Orchestrates brief -> ProductionPackage
  output/                    JSON + Markdown writers
  cli.ts                     `occ <brief.json> [--out <dir>]`
```
