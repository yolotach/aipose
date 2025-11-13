import type { WanAspectRatio, WanResolution, WanDuration } from "./fal-client";

export type AspectRatio = WanAspectRatio;
export type Resolution = WanResolution;
export type Duration = WanDuration;

export interface GeneratedVideo {
  id: string;
  videoUrl: string;
  prompt: string;
  aspectRatio: AspectRatio;
  resolution: Resolution;
  duration: Duration;
  seed: number;
  actualPrompt?: string;
  createdAt: Date;
}

export interface VideoGenerationStatus {
  isGenerating: boolean;
  progress?: number;
  error?: string;
}
