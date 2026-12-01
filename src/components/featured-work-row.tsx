import type { CSSProperties } from "react"

import { LazyVideo } from "@/components/lazy-video"
import { StoryLinkButton, type StoryMetadata } from "@/components/story-layout"
import { Separator } from "@/components/ui/separator"
import { shouldHandleClientNavigation } from "@/lib/client-nav"
import { clickedOn, storyTrackLabel } from "@/lib/umami"
import { getAvifSource } from "@/lib/utils"

const mediaGradient = `
  linear-gradient(to bottom, #000 0%, #000 78%, rgba(0,0,0,0.58) 90%, transparent 100%),
  linear-gradient(110deg, #000 80%, rgba(0,0,0,0.68) 95%, transparent 100%),
  linear-gradient(250deg, #000 80%, rgba(0,0,0,0.68) 95%, transparent 100%)
  `

const mediaFadeMaskStyle = {
  WebkitMaskImage: mediaGradient,
  maskImage: mediaGradient,
  WebkitMaskComposite: "source-in",
  maskComposite: "intersect",
} as CSSProperties

type FeaturedStory = {
  metadata: StoryMetadata
  path: `/stories/${string}`
  slug: string
}

type FeaturedMedium = StoryMetadata["media"][number]

function FeaturedMedia({ medium }: { medium: FeaturedMedium }) {
  if (medium.filepath.endsWith(".mp4")) {
    return (
      <LazyVideo
        alt={medium.alt}
        src={medium.filepath}
        style={mediaFadeMaskStyle}
      />
    )
  }

  const avifSource = getAvifSource(medium.filepath)

  return (
    <picture className="select-none">
      {avifSource ? <source srcSet={avifSource} type="image/avif" /> : null}
      <img
        alt={medium.alt}
        className="aspect-video w-full object-cover object-top"
        height={720}
        loading="lazy"
        src={medium.filepath}
        style={mediaFadeMaskStyle}
        width={1280}
      />
    </picture>
  )
}

export function FeaturedWorkRow({
  onOpenStory,
  story,
}: {
  onOpenStory: (slug: string) => void
  story: FeaturedStory
}) {
  const { metadata } = story
  const featuredMedium =
    metadata.media[metadata.featuredMediaIndex ?? 0] ?? metadata.media[0]

  if (!featuredMedium) {
    return null
  }

  return (
    <section
      className="space-y-10 border-t border-border py-16 md:space-y-16 md:py-34"
      id={story.slug}
    >
      <div className="grid gap-x-8 gap-y-8 md:grid-cols-2">
        <div className="space-y-5">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {metadata.title}
            </h2>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-8">
          <p className="max-w-2xl text-base leading-6 text-balance text-muted-foreground sm:text-xl sm:leading-8">
            {metadata.description}
          </p>

          <div className="flex flex-wrap gap-3">
            <StoryLinkButton
              data-umami-event={clickedOn(
                `Landing-Featured: ${storyTrackLabel(story.slug)}`
              )}
              href={story.path}
              onClick={(event) => {
                if (!shouldHandleClientNavigation(event)) {
                  return
                }

                event.preventDefault()
                onOpenStory(story.slug)
              }}
            >
              Read the story
            </StoryLinkButton>
          </div>
        </div>
      </div>
      <div>
        <Separator className="mx-auto mb-1 max-w-[90%]" />
        <FeaturedMedia medium={featuredMedium} />
      </div>
    </section>
  )
}
