import { Entrance } from "@/components/entrance"
import { FeaturedWorkRow } from "@/components/featured-work-row"
import { LandingBackground } from "@/components/landing-background"
import { HeroSection } from "@/components/landing-hero-section"
import { OverviewGraphics } from "@/components/overview-graphics"
import { StackLogoRow } from "@/components/stack-logo-row"
import { StoryLinkButton } from "@/components/story-layout"
import { TrackWhenVisible } from "@/components/track-when-visible"
import { Separator } from "@/components/ui/separator"
import { clickedOn, storyTrackLabel } from "@/lib/umami"
import { stories } from "@/stories/registry"
import type { NavigableRoute } from "@/types/content"

export function LandingPage({
  onNavigate,
}: {
  onNavigate: (route: NavigableRoute) => void
}) {
  return (
    <>
      <LandingBackground />
      <div className="relative isolate mx-auto flex max-w-360 flex-col px-4 md:px-16">
        <HeroSection />

        <section className="mb-16 space-y-8" id="mission">
          <Entrance delay={1.35} y={10}>
            <h2 className="mt-16 mb-6 text-center text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl md:mt-32 md:mb-8">
              I design and develop <b>intuitive</b> and <b>trustworthy</b> user
              experiences for AI applications
            </h2>
            <p className="mx-auto max-w-4xl text-center text-xl tracking-tight text-balance text-muted-foreground sm:text-2xl">
              Tying together research, design, and prototyping
            </p>
          </Entrance>
          <Entrance delay={1.55} y={10}>
            <StackLogoRow />
          </Entrance>
        </section>

        {stories.map((story) => (
          <TrackWhenVisible
            key={story.slug}
            target={`Landing-Featured: ${storyTrackLabel(story.slug)}`}
          >
            <FeaturedWorkRow
              onOpenStory={(slug) => onNavigate({ kind: "story", slug })}
              story={story}
            />
          </TrackWhenVisible>
        ))}

        <Separator className="mb-20 md:mb-32" orientation="horizontal" />

        <TrackWhenVisible target="Landing: Philosophy">
          <OverviewGraphics />
        </TrackWhenVisible>

        <TrackWhenVisible target="Landing: CTA">
          <section className="my-20 space-y-8 md:my-32" id="next">
            <h2 className="text-center text-3xl font-medium tracking-tighter sm:text-4xl">
              Where to go next
            </h2>
            <div className="flex w-full flex-col items-stretch gap-8 sm:mx-auto sm:max-w-3xl sm:flex-row">
              <div className="flex min-w-0 flex-1 flex-col items-center justify-end gap-4 px-4 text-center sm:gap-8">
                <span className="text-lg text-balance text-muted-foreground">
                  Browse a complete list of my projects and publications.
                </span>
                <StoryLinkButton
                  data-umami-event={clickedOn("Landing-CTA: Projects")}
                  href="/projects"
                  onClick={(event) => {
                    event.preventDefault()
                    onNavigate("projects")
                  }}
                >
                  See all projects
                </StoryLinkButton>
              </div>
              <Separator orientation="vertical" className="hidden sm:block" />
              <div className="flex min-w-0 flex-1 flex-col items-center justify-end gap-4 px-4 text-center sm:gap-8">
                <span className="text-lg text-balance text-muted-foreground">
                  See my academic background and work history.
                </span>
                <StoryLinkButton
                  data-umami-event={clickedOn("Landing-CTA: CV")}
                  href="/cv"
                  onClick={(event) => {
                    event.preventDefault()
                    onNavigate("cv")
                  }}
                >
                  Explore my CV
                </StoryLinkButton>
              </div>
            </div>
          </section>
        </TrackWhenVisible>
      </div>
    </>
  )
}
