import type { ComponentType } from "react"

import type { StoryMetadata } from "@/components/story-layout"
import {
  projectData as speedrunAnalysisData,
  SpeedrunAnalysisStory,
} from "@/stories/speedrun-analysis"
import {
  projectData as tutorialGeneratorData,
  TutorialGeneratorStory,
} from "@/stories/tutorial-generator"
import {
  projectData as zoteroExplorerData,
  ZoteroExplorerStory,
} from "@/stories/zotero-explorer"

export type StoryEntry = {
  Component: ComponentType
  metadata: StoryMetadata
  path: `/stories/${string}`
  slug: string
}

function createStoryEntry(
  metadata: StoryMetadata,
  Component: ComponentType
): StoryEntry {
  return {
    Component,
    metadata,
    path: `/stories/${metadata.projectId}`,
    slug: metadata.projectId,
  }
}

export const stories = [
  createStoryEntry(zoteroExplorerData, ZoteroExplorerStory),
  createStoryEntry(tutorialGeneratorData, TutorialGeneratorStory),
  createStoryEntry(speedrunAnalysisData, SpeedrunAnalysisStory),
]

export function getStoryBySlug(slug: string) {
  return stories.find((story) => story.slug === slug)
}
