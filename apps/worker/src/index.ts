import { VIDEO_DEFAULTS } from "@repo/shared";

async function main() {
  console.log("=====================================================");
  console.log("AI Video Render Worker Initialized");
  console.log("=====================================================");
  console.log(`Default Video FPS: ${VIDEO_DEFAULTS.FPS}`);
  console.log(`Landscape Aspect Ratio: ${VIDEO_DEFAULTS.ASPECT_RATIO_LANDSCAPE}`);
  console.log(`Portrait Aspect Ratio: ${VIDEO_DEFAULTS.ASPECT_RATIO_PORTRAIT}`);
  console.log("Watching for render jobs...");
}

main().catch((err) => {
  console.error("Fatal error starting Render Worker:", err);
  process.exit(1);
});
