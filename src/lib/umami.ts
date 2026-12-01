import { projects } from "@/data/projects"

/** Umami truncates event names beyond this length. */
export const UMAMI_EVENT_NAME_MAX = 50

/** Longest outbound suffix currently used: ": Github" */
const PROJECT_LABEL_MAX =
  UMAMI_EVENT_NAME_MAX - "Clicked on Projects-".length - ": Github".length

const STORY_TRACK_LABELS: Record<string, string> = {
  "zotero-explorer": "Zotero",
  "tutorial-generator": "Tutorial",
  "speedrun-analysis": "Speedrun",
}

const PROJECT_TRACK_LABELS = buildProjectTrackLabels(
  projects.map((project) => project.id)
)

export function trackEvent(
  name: string,
  data?: Record<string, string | number | boolean>
) {
  window.umami?.track(clampEventName(name), data)
}

export function scrolledTo(target: string) {
  return clampEventName(`Scrolled to ${target}`)
}

export function clickedOn(target: string) {
  return clampEventName(`Clicked on ${target}`)
}

/** Short human label for a story slug / projectId. */
export function storyTrackLabel(projectId: string) {
  return (
    STORY_TRACK_LABELS[projectId] ??
    titleCaseWords(projectId.split("-").slice(0, 1))
  )
}

/** Short unique human label for a projects-list entry id. */
export function projectTrackLabel(projectId: string) {
  return (
    PROJECT_TRACK_LABELS[projectId] ??
    fitProjectLabel(titleCaseWords(projectId.split("-").slice(0, 2)))
  )
}

/** Categorize an outbound link for the event-name suffix. */
export function outboundTrackKind(href: string, label: string) {
  const haystack = `${label} ${href}`.toLowerCase()

  if (/github\.com/.test(haystack) || /^code$/i.test(label.trim())) {
    return "Github"
  }

  if (
    /paper|preprint|publication|doi\.org|arxiv|ssrn|edtechbooks|acm\.org|ieee/i.test(
      haystack
    )
  ) {
    return "Paper"
  }

  return "Demo"
}

export function humanizeKebab(value: string) {
  return titleCaseWords(value.split("-"))
}

function titleCaseWords(parts: string[]) {
  return parts
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}

function fitProjectLabel(label: string) {
  if (label.length <= PROJECT_LABEL_MAX) {
    return label
  }

  return label.slice(0, PROJECT_LABEL_MAX).trim()
}

function buildProjectTrackLabels(ids: string[]) {
  const labels: Record<string, string> = {}
  const used = new Set<string>()

  for (const id of ids) {
    const parts = id.split("-")
    const candidates = [
      titleCaseWords(parts.slice(0, 2)),
      titleCaseWords(parts.slice(0, 3)),
      titleCaseWords([...parts.slice(0, 2), parts.at(-1) ?? ""]),
      titleCaseWords(parts),
    ]

    let label = fitProjectLabel(candidates[0] ?? id)
    for (const candidate of candidates) {
      const fitted = fitProjectLabel(candidate)
      if (!used.has(fitted)) {
        label = fitted
        break
      }
    }

    if (used.has(label)) {
      let suffix = 2
      while (used.has(fitProjectLabel(`${label} ${suffix}`))) {
        suffix += 1
      }
      label = fitProjectLabel(`${label} ${suffix}`)
    }

    used.add(label)
    labels[id] = label
  }

  return labels
}

function clampEventName(name: string) {
  if (import.meta.env.DEV && name.length > UMAMI_EVENT_NAME_MAX) {
    console.warn(
      `[umami] event name exceeds ${UMAMI_EVENT_NAME_MAX} chars (${name.length}): ${name}`
    )
  }

  return name.slice(0, UMAMI_EVENT_NAME_MAX)
}

declare global {
  interface Window {
    umami?: {
      track: (
        eventName: string,
        data?: Record<string, string | number | boolean>
      ) => void
    }
  }
}
