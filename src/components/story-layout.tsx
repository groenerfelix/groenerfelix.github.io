import { ChevronDown } from "lucide-react"
import {
  createContext,
  useContext,
  useId,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react"
import { AnimatePresence, motion } from "motion/react"

import { Entrance } from "@/components/entrance"
import { LazyVideo } from "@/components/lazy-video"
import { TrackWhenVisible } from "@/components/track-when-visible"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  clickedOn,
  humanizeKebab,
  outboundTrackKind,
  storyTrackLabel,
} from "@/lib/umami"
import { cn, easeOut, getAvifSource, useReducedMotion } from "@/lib/utils"

const StoryAnalyticsContext = createContext<string | null>(null)

function useStoryTrackLabel() {
  const label = useContext(StoryAnalyticsContext)
  if (!label) {
    throw new Error("Story analytics components must render inside StoryFrame")
  }
  return label
}

type StoryLink = {
  buttonText: string
  cta: string
  href: string
}

type StoryMedium = {
  filepath: string
  caption: string
  alt: string
}

export type StoryMetadata = {
  title: string
  description: string
  date: string
  projectId: string
  tags: string[]
  media: StoryMedium[]
  featuredMediaIndex?: number
  links?: StoryLink[]
}

type StoryFrameProps = {
  children: ReactNode
  metadata: StoryMetadata
}

export function StoryFrame({ children, metadata }: StoryFrameProps) {
  const trackLabel = storyTrackLabel(metadata.projectId)

  return (
    <StoryAnalyticsContext.Provider value={trackLabel}>
      <article className="mx-auto flex w-full max-w-360 flex-col px-4 py-24 md:px-16 md:py-32">
        <Entrance>
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="max-w-4xl text-4xl leading-tight font-semibold tracking-tight text-balance text-foreground sm:text-6xl">
                {metadata.title}
              </h1>
            </div>

            <p className="max-w-2xl text-xl leading-8 tracking-tight text-balance text-muted-foreground sm:text-2xl">
              {metadata.description}
            </p>
          </div>
        </Entrance>
        <Entrance delay={0.32}>
          <div className="mx-auto mt-20 w-full max-w-5xl space-y-20 md:mt-28 md:space-y-36">
            {children}
          </div>
        </Entrance>

        {metadata.links ? <StoryLinkBar links={metadata.links} /> : null}
      </article>
    </StoryAnalyticsContext.Provider>
  )
}

type StorySectionProps = {
  children: ReactNode
  className?: string
  eyebrow?: string
  title: string
  trackName: string
}

export function StorySection({
  children,
  className,
  eyebrow,
  title,
  trackName,
}: StorySectionProps) {
  const storyLabel = useStoryTrackLabel()
  const sectionLabel = humanizeKebab(trackName)

  return (
    <TrackWhenVisible target={`Story-${storyLabel}: ${sectionLabel}`}>
      <section className={cn("grid gap-x-8 gap-y-8 md:grid-cols-2", className)}>
        <div className="space-y-3">
          {eyebrow ? (
            <p className="text-sm tracking-[0.2em] text-primary uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="text-2xl font-semibold tracking-tight text-balance text-foreground">
            {title}
          </h2>
        </div>
        <div className="space-y-6 text-lg leading-8 text-pretty text-muted-foreground">
          {children}
        </div>
      </section>
    </TrackWhenVisible>
  )
}

type StoryMediaProps = {
  medium: StoryMedium
  className?: string
  priority?: boolean
}

export function StoryMedia({
  medium,
  className,
  priority = false,
}: StoryMediaProps) {
  const avifSource = getAvifSource(medium.filepath)

  return (
    <figure className={cn("space-y-3", className)}>
      {medium.filepath.endsWith(".mp4") ? (
        <LazyVideo
          alt={medium.alt}
          className="rounded-md border border-border"
          src={medium.filepath}
        />
      ) : (
        <picture className="block overflow-hidden rounded-md border border-border">
          {avifSource ? <source srcSet={avifSource} type="image/avif" /> : null}
          <img
            alt={medium.alt}
            className="aspect-video w-full object-cover object-top"
            height={720}
            loading={priority ? "eager" : "lazy"}
            src={medium.filepath}
            width={1280}
          />
        </picture>
      )}
      {medium.caption ? (
        <figcaption className="text-center text-sm leading-6 text-muted-foreground">
          {medium.caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

type StoryDetailsProps = {
  children: ReactNode
  title: string
}

export function StoryDetails({ children, title }: StoryDetailsProps) {
  const [isOpen, setIsOpen] = useState(false)
  const reducedMotion = useReducedMotion()
  const contentId = useId()

  return (
    <div className="rounded-md border border-border bg-card/30 px-5 py-4">
      <button
        aria-controls={contentId}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-base font-medium text-foreground"
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        <span>{title}</span>
        <motion.span
          animate={reducedMotion ? undefined : { rotate: isOpen ? 180 : 0 }}
          className="grid size-4 shrink-0 place-items-center text-primary"
          transition={
            reducedMotion ? undefined : { duration: 0.28, ease: easeOut }
          }
        >
          <ChevronDown className="size-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            animate={reducedMotion ? undefined : { height: "auto", opacity: 1 }}
            exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
            initial={reducedMotion ? false : { height: 0, opacity: 0 }}
            id={contentId}
            className="overflow-hidden"
            transition={
              reducedMotion ? undefined : { duration: 0.32, ease: easeOut }
            }
          >
            <div className="mt-4 space-y-4 border-t border-border pt-4 text-base leading-7 text-muted-foreground">
              {children}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

type StoryCalloutProps = {
  children: ReactNode
  title?: string
}

export function StoryCallout({
  children,
  title = "Learning",
}: StoryCalloutProps) {
  return (
    <aside className="border-l border-primary pl-5 text-base leading-7 text-foreground">
      <p className="mb-2 text-sm tracking-[0.2em] text-primary uppercase">
        {title}
      </p>
      <div className="text-muted-foreground">{children}</div>
    </aside>
  )
}

type StoryTextBox = {
  contents: ReactNode
  title: string
}

type StoryTextPairProps = {
  boxes: [StoryTextBox, StoryTextBox]
  heading: string
  paragraph: string
}

export function StoryTextPair({
  boxes,
  heading,
  paragraph,
}: StoryTextPairProps) {
  return (
    <section className="space-y-6">
      <div className="max-w-3xl space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight text-balance text-foreground">
          {heading}
        </h2>
        <p className="text-lg leading-8 text-pretty text-muted-foreground">
          {paragraph}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {boxes.map((box) => (
          <article
            className="rounded-md border border-border bg-card/30 p-5"
            key={box.title}
          >
            <h3 className="text-base font-semibold tracking-tight text-foreground">
              {box.title}
            </h3>
            <div className="mt-4 text-base leading-7 text-pretty text-muted-foreground">
              {box.contents}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function StoryLinkBar({ links }: { links: StoryLink[] }) {
  const storyLabel = useStoryTrackLabel()

  return (
    <TrackWhenVisible className="mt-32" target={`Story-${storyLabel}: CTA`}>
      <div className="mx-auto flex w-full flex-col items-stretch gap-8 sm:max-w-6xl sm:flex-row">
        {links.map((link, index) => (
          <div className="contents" key={link.href}>
            {index > 0 ? <Separator orientation="vertical" /> : null}
            <div className="flex min-w-0 flex-1 flex-col items-center justify-end gap-4 px-4 text-center sm:gap-8">
              <span className="text-lg text-balance text-muted-foreground">
                {link.cta}
              </span>
              <StoryLinkButton
                data-umami-event={clickedOn(
                  `Story-${storyLabel}: ${outboundTrackKind(link.href, link.buttonText)}`
                )}
                href={link.href}
                rel="noreferrer"
                target="_blank"
              >
                {link.buttonText}
              </StoryLinkButton>
            </div>
          </div>
        ))}
      </div>
    </TrackWhenVisible>
  )
}

export function StoryLinkButton({
  children,
  className,
  ...props
}: ComponentProps<"a">) {
  return (
    <Button
      asChild
      className={cn(
        "text-md min-w-32 rounded-full px-4 py-4 font-bold",
        className
      )}
      size="sm"
    >
      <a className="leading-3" {...props}>
        {children}
      </a>
    </Button>
  )
}
