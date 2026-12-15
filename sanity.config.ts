"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";

import { getSanityEnv } from "@/lib/env";
import { schemaTypes } from "@/sanity/schemaTypes";

const { projectId, dataset } = getSanityEnv();

export default defineConfig({
  name: "grew-studio",
  title: "그루 Grew 관리자",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes,
  },
});
