import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "placeholder";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = "2023-05-03";

// Simulation Mode Detection
const isSimulationMode = projectId === "placeholder" || !projectId;

// Core Sanity Client
const baseClient = createClient({
  projectId: isSimulationMode ? "a0b1c2d3" : projectId, // Use a fake but valid-format ID for stable init
  dataset,
  apiVersion,
  useCdn: process.env.NODE_ENV === "production",
});

// Safe Client Wrapper (Proxy)
// We export this as 'client' for all pages to use
export const client: any = new Proxy(baseClient, {
  get(target, prop, receiver) {
    if (isSimulationMode && prop === "fetch") {
      // Intercept fetch calls in simulation mode to avoid network errors
      return async () => {
        console.warn("Sanity Simulation Mode: Fetch suppressed.");
        return [];
      };
    }
    return Reflect.get(target, prop, receiver);
  }
});

// Initialize builder strictly on the baseClient to avoid Proxy-related internal crashes
const builder = isSimulationMode ? null : imageUrlBuilder(baseClient);

export function urlFor(source: any) {
  // Absolute failover for images when simulation mode is active or source is missing
  if (!source || isSimulationMode || !builder) {
    return {
      url: () => "/images/placeholders/brand-infra.png",
      image: () => ({ url: () => "/images/placeholders/brand-infra.png" })
    } as any;
  }
  return builder.image(source);
}
