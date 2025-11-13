"use client";

import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { toast } from "sonner";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { AspectRatio, Resolution, Duration, GeneratedVideo } from "@/lib/types";
import {
  PROMPT_PRESETS,
  ASPECT_RATIO_OPTIONS,
  RESOLUTION_OPTIONS,
  DURATION_OPTIONS,
} from "@/lib/config";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("16:9");
  const [resolution, setResolution] = useState<Resolution>("1080p");
  const [duration, setDuration] = useState<Duration>("5");
  const [isGenerating, setIsGenerating] = useState(false);
  const [videos, setVideos] = useState<GeneratedVideo[]>([]);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt");
      return;
    }

    setIsGenerating(true);
    const loadingToast = toast.loading("Generating your video...");

    try {
      const response = await fetch("/api/text-to-video", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
          aspectRatio,
          resolution,
          duration,
          enablePromptExpansion: true,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to generate video");
      }

      const newVideo: GeneratedVideo = {
        id: uuidv4(),
        videoUrl: data.video.url,
        prompt,
        aspectRatio,
        resolution,
        duration,
        seed: data.seed,
        actualPrompt: data.actualPrompt,
        createdAt: new Date(),
      };

      setVideos([newVideo, ...videos]);
      toast.success("Video generated successfully!", { id: loadingToast });
    } catch (error) {
      console.error("Error generating video:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to generate video",
        { id: loadingToast }
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const applyPreset = (presetPrompt: string) => {
    setPrompt(presetPrompt);
    toast.success("Preset applied!");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Logo />
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-6xl">
          {/* Title Section */}
          <div className="mb-8 text-center">
            <h2 className="mb-2 text-4xl font-bold">
              Text to Video Generator
            </h2>
            <p className="text-muted-foreground">
              Transform your ideas into stunning videos with AI
            </p>
          </div>

          {/* Generator Section */}
          <div className="mb-8 grid gap-6 lg:grid-cols-3">
            {/* Left Panel - Input */}
            <div className="space-y-4 lg:col-span-2">
              <div className="rounded-2xl bg-card p-6 shadow-sm border">
                <label className="mb-2 block font-medium">Your Prompt</label>
                <Textarea
                  placeholder="Describe the video you want to create..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[120px] resize-none"
                  maxLength={800}
                />
                <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{prompt.length}/800 characters</span>
                </div>

                {/* Preset Prompts */}
                <div className="mt-4">
                  <label className="mb-2 block text-sm font-medium">
                    Quick Presets
                  </label>
                  <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
                    {PROMPT_PRESETS.map((preset) => (
                      <Button
                        key={preset.label}
                        variant="outline"
                        size="sm"
                        onClick={() => applyPreset(preset.prompt)}
                        className="justify-start"
                        title={preset.description}
                      >
                        <Sparkles className="mr-1 size-3" />
                        {preset.label}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Panel - Settings */}
            <div className="space-y-4">
              <div className="rounded-2xl bg-card p-6 shadow-sm border">
                <h3 className="mb-4 font-semibold">Settings</h3>

                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Aspect Ratio
                    </label>
                    <Select
                      value={aspectRatio}
                      onValueChange={(value) => setAspectRatio(value as AspectRatio)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {ASPECT_RATIO_OPTIONS.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Resolution
                    </label>
                    <Select
                      value={resolution}
                      onValueChange={(value) => setResolution(value as Resolution)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {RESOLUTION_OPTIONS.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Duration
                    </label>
                    <Select
                      value={duration}
                      onValueChange={(value) => setDuration(value as Duration)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {DURATION_OPTIONS.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    onClick={handleGenerate}
                    disabled={isGenerating || !prompt.trim()}
                    className="w-full"
                    variant="gradientPrimary"
                    size="lg"
                    loading={isGenerating}
                  >
                    {isGenerating ? "Generating..." : "Generate Video"}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Generated Videos */}
          {videos.length > 0 && (
            <div>
              <h3 className="mb-4 text-2xl font-bold">Generated Videos</h3>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {videos.map((video) => (
                  <div
                    key={video.id}
                    className="overflow-hidden rounded-2xl bg-card shadow-sm border"
                  >
                    <video
                      src={video.videoUrl}
                      controls
                      className="aspect-video w-full bg-black"
                    />
                    <div className="p-4">
                      <p className="mb-2 line-clamp-2 text-sm">
                        {video.prompt}
                      </p>
                      <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                        <span className="rounded bg-muted px-2 py-1">
                          {video.resolution}
                        </span>
                        <span className="rounded bg-muted px-2 py-1">
                          {video.aspectRatio}
                        </span>
                        <span className="rounded bg-muted px-2 py-1">
                          {video.duration}s
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t py-16 text-foreground/60">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
            {/* Logo and Copyright */}
            <div className="lg:col-span-1">
              <a
                href="https://aipose.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block hover:opacity-80 transition-opacity"
              >
                <Logo className="opacity-70 grayscale" />
              </a>
              <p className="mt-4 text-sm opacity-90">
                © {new Date().getFullYear()} AiPose. All rights reserved.
              </p>
              <p className="mt-2 text-sm opacity-70">
                AI-powered creative tools for everyone.
              </p>
            </div>

            {/* Links Grid */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:col-span-3 lg:grid-cols-3">
              {/* Product */}
              <div>
                <h3 className="mb-4 font-bold text-base text-secondary">
                  Product
                </h3>
                <div className="flex flex-col gap-2.5">
                  <a
                    href="https://aipose.ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-medium hover:text-foreground transition-colors"
                  >
                    Home
                  </a>
                  <a
                    href="https://aipose.ai/pricing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-medium hover:text-foreground transition-colors"
                  >
                    Pricing
                  </a>
                  <a
                    href="https://aipose.ai/blog"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-medium hover:text-foreground transition-colors"
                  >
                    Blog
                  </a>
                  <a
                    href="https://aipose.ai/affiliate"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-medium hover:text-foreground transition-colors"
                  >
                    Affiliate Program
                  </a>
                </div>
              </div>

              {/* Support */}
              <div>
                <h3 className="mb-4 font-bold text-base text-secondary">
                  Support
                </h3>
                <div className="flex flex-col gap-2.5">
                  <a
                    href="mailto:business@aipose.ai"
                    className="block font-medium hover:text-foreground transition-colors"
                  >
                    Contact Us
                  </a>
                  <a
                    href="https://aipose.ai/trust-and-safety"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-medium hover:text-foreground transition-colors"
                  >
                    Trust & Safety
                  </a>
                </div>
              </div>

              {/* Legal */}
              <div>
                <h3 className="mb-4 font-bold text-base text-secondary">
                  Legal
                </h3>
                <div className="flex flex-col gap-2.5">
                  <a
                    href="https://aipose.ai/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-medium hover:text-foreground transition-colors"
                  >
                    Privacy Policy
                  </a>
                  <a
                    href="https://aipose.ai/terms-of-service"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-medium hover:text-foreground transition-colors"
                  >
                    Terms of Service
                  </a>
                  <a
                    href="https://aipose.ai/refund-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-medium hover:text-foreground transition-colors"
                  >
                    Refund Policy
                  </a>
                  <a
                    href="https://aipose.ai/payment-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-medium hover:text-foreground transition-colors"
                  >
                    Payment Policy
                  </a>
                  <a
                    href="https://aipose.ai/credits-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-medium hover:text-foreground transition-colors"
                  >
                    Credits Policy
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
