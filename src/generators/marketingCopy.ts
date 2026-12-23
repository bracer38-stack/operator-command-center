import type { MarketingCopy, VideoBrief } from "../types.js";
import { OBJECTIVE_PROFILES } from "../data/objectives.js";

function slugKeywords(brief: VideoBrief): string[] {
  const base = [
    brief.brandName,
    brief.product,
    OBJECTIVE_PROFILES[brief.objective].label,
    ...(brief.keyBenefits ?? []),
  ];
  return Array.from(new Set(base.map((s) => s.trim()).filter(Boolean)));
}

const MAX_HASHTAG_WORDS = 4;

/** Turns each phrase into one CamelCase hashtag, skipping phrases too long to read as a tag. */
function hashtagify(phrases: string[]): string[] {
  const tags = new Map<string, string>();
  for (const phrase of phrases) {
    const words = phrase
      .replace(/['’]/g, "")
      .split(/[^\p{L}\p{M}\p{N}]+/u)
      .filter(Boolean);
    if (words.length === 0 || words.length > MAX_HASHTAG_WORDS) continue;
    const tag = `#${words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join("")}`;
    const key = tag.toLowerCase();
    if (!tags.has(key)) tags.set(key, tag);
  }
  return [...tags.values()];
}

export function buildMarketingCopy(brief: VideoBrief): MarketingCopy {
  const objective = OBJECTIVE_PROFILES[brief.objective];
  const keywords = slugKeywords(brief);
  const cta = brief.callToAction ?? `Get ${brief.product} today`;

  const hashtags = hashtagify(keywords).slice(0, 12);

  const youtubeTitle = `${brief.product} by ${brief.brandName} — ${objective.label.replace(/_/g, " ")} That Actually Works`;

  const youtubeDescription =
    `${brief.product} from ${brief.brandName} — built for ${brief.targetAudience ?? "people who want results"}.\n\n` +
    `${brief.keyBenefits && brief.keyBenefits.length ? brief.keyBenefits.map((b) => `✔ ${b}`).join("\n") + "\n\n" : ""}` +
    `${cta}\n\n` +
    hashtags.join(" ");

  const thumbnailConcept =
    `Bold hero shot of ${brief.product} centered against a clean ${objective.colorPalette} background, ` +
    `high-contrast 3-5 word text overlay (e.g. "${cta.toUpperCase()}"), subject making direct eye contact, ` +
    `bright rim light separating subject from background for thumbnail pop.`;

  const instagramCaption = `${brief.product} just changed the game. ${cta} 👇\n\n${hashtags.slice(0, 6).join(" ")}`;
  const tiktokCaption = `pov: you finally found ${brief.product} 😮‍💨 ${cta}\n${hashtags.slice(0, 5).join(" ")}`;
  const linkedinPost =
    `We built ${brief.product} to solve a real problem for ${brief.targetAudience ?? "our customers"}.\n\n` +
    `${brief.keyBenefits && brief.keyBenefits.length ? brief.keyBenefits.join(" • ") + "\n\n" : ""}` +
    `${cta} — link in comments.`;
  const facebookPost = `Meet ${brief.product} from ${brief.brandName}. ${cta}. Tag someone who needs this!`;

  return {
    youtubeTitle,
    youtubeDescription,
    seoKeywords: keywords,
    thumbnailConcept,
    hashtags,
    instagramCaption,
    tiktokCaption,
    linkedinPost,
    facebookPost,
  };
}
