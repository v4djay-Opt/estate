"use client";

/**
 * This route is responsible for the Sanity Studio.
 * It should be kept separate from the public-facing pages.
 */

import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
