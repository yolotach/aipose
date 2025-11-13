export interface PromptPreset {
  label: string;
  prompt: string;
  description: string;
}

export const PROMPT_PRESETS: PromptPreset[] = [
  {
    label: "Sunset Beach",
    prompt: "A serene sunset over a tropical beach with gentle waves lapping at the shore, palm trees swaying in the breeze, and seagulls flying in the golden sky",
    description: "Peaceful beach scene at sunset"
  },
  {
    label: "Cyberpunk City",
    prompt: "A futuristic cyberpunk cityscape at night with neon lights reflecting off wet streets, flying cars zooming between towering skyscrapers, holographic advertisements flickering in the rain",
    description: "Futuristic neon city at night"
  },
  {
    label: "Forest Walk",
    prompt: "A peaceful walk through an ancient forest with sunbeams filtering through the canopy, moss-covered trees, and a gentle stream flowing alongside the path",
    description: "Tranquil forest pathway"
  },
  {
    label: "Space Journey",
    prompt: "A breathtaking view of a spacecraft gliding through a colorful nebula, with distant planets and stars twinkling in the cosmic expanse",
    description: "Journey through space"
  },
  {
    label: "Mountain Lake",
    prompt: "A crystal-clear mountain lake reflecting snow-capped peaks, surrounded by wildflowers in full bloom, with clouds drifting peacefully across the sky",
    description: "Pristine alpine lake scene"
  },
  {
    label: "Urban Time-lapse",
    prompt: "A dynamic time-lapse of a bustling city street from dawn to dusk, showing the flow of traffic, pedestrians, and the changing light across modern architecture",
    description: "City life in motion"
  }
];

export const ASPECT_RATIO_OPTIONS = [
  { value: "16:9" as const, label: "16:9 (Landscape)" },
  { value: "9:16" as const, label: "9:16 (Portrait)" },
  { value: "1:1" as const, label: "1:1 (Square)" },
];

export const RESOLUTION_OPTIONS = [
  { value: "480p" as const, label: "480p (SD)" },
  { value: "720p" as const, label: "720p (HD)" },
  { value: "1080p" as const, label: "1080p (Full HD)" },
];

export const DURATION_OPTIONS = [
  { value: "5" as const, label: "5 seconds" },
  { value: "10" as const, label: "10 seconds" },
];
