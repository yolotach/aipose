import { NextRequest, NextResponse } from "next/server";
import { generateTextToVideo, type GenerateTextToVideoParams } from "@/lib/fal-client";

export const maxDuration = 300; // 5 minutes timeout for video generation

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const params: GenerateTextToVideoParams = {
      prompt: body.prompt,
      aspectRatio: body.aspectRatio,
      resolution: body.resolution,
      duration: body.duration,
      negativePrompt: body.negativePrompt,
      enablePromptExpansion: body.enablePromptExpansion ?? true,
      seed: body.seed,
    };

    // Validate required fields
    if (!params.prompt || params.prompt.trim().length === 0) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    // Generate video
    const result = await generateTextToVideo(params);

    return NextResponse.json({
      success: true,
      video: result.video,
      seed: result.seed,
      actualPrompt: result.actual_prompt,
    });
  } catch (error) {
    console.error("[API] Text-to-video error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to generate video"
      },
      { status: 500 }
    );
  }
}
