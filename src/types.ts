export type ObjectiveType =
  | "product_sales"
  | "brand_awareness"
  | "app_demo"
  | "educational"
  | "podcast_promo"
  | "social_ad"
  | "luxury_commercial"
  | "real_estate"
  | "fitness"
  | "fashion"
  | "testimonial"
  | "tutorial";

export type PlatformType =
  | "instagram_reels"
  | "tiktok"
  | "youtube_shorts"
  | "linkedin"
  | "facebook"
  | "pinterest"
  | "website_hero"
  | "google_play"
  | "app_store"
  | "tv_commercial";

export type AspectRatio = "9:16" | "16:9" | "1:1" | "4:5";

export type GenTool = "veo" | "sora" | "runway" | "kling" | "pika" | "luma";

export type BeatName =
  | "Hook"
  | "Problem"
  | "Solution"
  | "Benefits"
  | "Proof"
  | "Call To Action";

export interface VideoBrief {
  projectName: string;
  objective: ObjectiveType;
  platform: PlatformType;
  brandName: string;
  product: string;
  targetAudience?: string;
  keyBenefits?: string[];
  /** A true, supportable claim for the Proof scene, e.g. "Rated 4.8 stars by 2,000 customers." */
  proofPoint?: string;
  tone?: string;
  callToAction?: string;
  durationSecondsOverride?: number;
  aspectRatioOverride?: AspectRatio;
  wardrobeNotes?: string;
  locationNotes?: string;
  musicNotes?: string;
}

export interface ToolPrompt {
  tool: GenTool;
  prompt: string;
}

export interface Scene {
  sceneNumber: number;
  beat: BeatName;
  durationSeconds: number;
  location: string;
  timeOfDay: string;
  cameraAngle: string;
  lens: string;
  cameraMovement: string;
  lighting: string;
  mood: string;
  colorPalette: string;
  wardrobe: string;
  props: string;
  action: string;
  voiceover: string;
  soundEffects: string;
  music: string;
  transition: string;
  aiPrompt: string;
  negativePrompt: string;
  toolPrompts: ToolPrompt[];
}

export interface VoiceoverLine {
  sceneNumber: number;
  beat: BeatName;
  text: string;
  deliveryStyle: string;
  pacing: string;
  emphasis: string;
  pauseNotes: string;
}

export interface MarketingCopy {
  youtubeTitle: string;
  youtubeDescription: string;
  seoKeywords: string[];
  thumbnailConcept: string;
  hashtags: string[];
  instagramCaption: string;
  tiktokCaption: string;
  linkedinPost: string;
  facebookPost: string;
}

export interface ShotListItem {
  sceneNumber: number;
  shotType: string;
  description: string;
  estimatedDurationSeconds: number;
  broll: boolean;
}

export interface SubtitleCue {
  index: number;
  startSeconds: number;
  endSeconds: number;
  text: string;
}

export interface ProductionPackage {
  brief: VideoBrief;
  aspectRatio: AspectRatio;
  totalDurationSeconds: number;
  logline: string;
  colorGradeNotes: string;
  scenes: Scene[];
  voiceoverScript: VoiceoverLine[];
  shotList: ShotListItem[];
  subtitles: SubtitleCue[];
  marketing: MarketingCopy;
  ffmpegAssemblyCommand: string;
}
