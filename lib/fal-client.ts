import { fal } from "@fal-ai/client";

// Configure FAL client with API key
fal.config({
  credentials: process.env.FAL_KEY,
});

/**
 * Aspect ratios supported by Wan 2.5 Preview
 */
export type WanAspectRatio = "16:9" | "9:16" | "1:1";

/**
 * Video resolutions supported by Wan 2.5 Preview
 */
export type WanResolution = "480p" | "720p" | "1080p";

/**
 * Video durations supported by Wan 2.5 Preview (in seconds)
 */
export type WanDuration = "5" | "10";

/**
 * Parameters for Wan 2.5 Preview Text-to-Video API
 */
export interface GenerateTextToVideoParams {
  prompt: string;
  aspectRatio?: WanAspectRatio;
  resolution?: WanResolution;
  duration?: WanDuration;
  negativePrompt?: string;
  enablePromptExpansion?: boolean;
  seed?: number;
}

/**
 * Wan 2.5 Preview Text-to-Video API Response
 */
export interface TextToVideoResult {
  video: {
    url: string;
    content_type: string;
  };
  seed: number;
  actual_prompt?: string;
}

/**
 * Generate video from text using Wan 2.5 Preview Text-to-Video API
 */
export async function generateTextToVideo(
  params: GenerateTextToVideoParams,
): Promise<TextToVideoResult> {
  const resolution = params.resolution || "1080p";
  const duration = params.duration || "5";
  const aspectRatio = params.aspectRatio || "16:9";

  console.log(`[Text-to-Video] Generating video from prompt...`);
  console.log(`[Text-to-Video] Resolution: ${resolution}, Duration: ${duration}s, Aspect Ratio: ${aspectRatio}`);

  // Validate prompt length
  if (params.prompt.length > 800) {
    throw new Error("Prompt exceeds maximum length of 800 characters");
  }

  if (params.negativePrompt && params.negativePrompt.length > 500) {
    throw new Error("Negative prompt exceeds maximum length of 500 characters");
  }

  try {
    const result = await fal.subscribe("fal-ai/wan-25-preview/text-to-video", {
      input: {
        prompt: params.prompt,
        aspect_ratio: aspectRatio,
        resolution: resolution,
        duration: duration,
        negative_prompt: params.negativePrompt,
        enable_prompt_expansion: params.enablePromptExpansion ?? true,
        seed: params.seed,
      },
      logs: true,
      onQueueUpdate: (update) => {
        if (update.status === "IN_PROGRESS") {
          console.log(`[Text-to-Video] Processing...`);
        }
      },
    });

    console.log("[Text-to-Video] API call completed");

    const resultData = (result as any).data || result;
    const typedResult = resultData as TextToVideoResult;

    if (!typedResult.video?.url) {
      console.error("[Text-to-Video] Invalid response:", JSON.stringify(result, null, 2));
      throw new Error("API did not return video URL");
    }

    console.log(`[Text-to-Video] Video generated successfully`);
    console.log(`[Text-to-Video] Video URL: ${typedResult.video.url}`);

    return typedResult;
  } catch (error) {
    console.error("[Text-to-Video] Generation failed:", error);
    throw error;
  }
}
