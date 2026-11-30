import { useEffect } from "react"

import {
  DEFAULT_OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site"
import type { AppRoute } from "@/types/content"
import { getStoryBySlug } from "@/stories/registry"

function upsertMeta(
  selector: string,
  attributes: Record<string, string>,
  content?: string
) {
  let element = document.head.querySelector(selector) as HTMLMetaElement | null

  if (!element) {
    element = document.createElement("meta")
    for (const [key, value] of Object.entries(attributes)) {
      element.setAttribute(key, value)
    }
    document.head.appendChild(element)
  }

  if (content !== undefined) {
    element.setAttribute("content", content)
  }
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector(
    `link[rel="${rel}"]`
  ) as HTMLLinkElement | null

  if (!element) {
    element = document.createElement("link")
    element.rel = rel
    document.head.appendChild(element)
  }

  element.href = href
}

export function getRouteMeta(route: AppRoute) {
  if (route.kind === "projects") {
    return {
      title: `Projects | ${SITE_NAME}`,
      description:
        "Publications, talks, coding projects, and experiments by Felix Gröner.",
      path: "/projects",
    }
  }

  if (route.kind === "cv") {
    return {
      title: `CV | ${SITE_NAME}`,
      description:
        "Academic background and professional experience for Felix Gröner.",
      path: "/cv",
    }
  }

  if (route.kind === "story") {
    const story = getStoryBySlug(route.slug)

    if (story) {
      return {
        title: `${story.metadata.title} | ${SITE_NAME}`,
        description: story.metadata.description,
        path: story.path,
      }
    }
  }

  if (route.kind === "not-found") {
    return {
      title: `Page not found | ${SITE_NAME}`,
      description: SITE_DESCRIPTION,
      path: "/404",
    }
  }

  return {
    title: `${SITE_NAME} | Human-LLM Interaction Researcher, Designer, Developer`,
    description: SITE_DESCRIPTION,
    path: "/",
  }
}

export function useDocumentMeta(route: AppRoute) {
  useEffect(() => {
    const meta = getRouteMeta(route)
    const url = `${SITE_URL}${meta.path === "/" ? "" : meta.path}`

    document.title = meta.title

    upsertMeta('meta[name="description"]', { name: "description" }, meta.description)
    upsertMeta('meta[property="og:title"]', { property: "og:title" }, meta.title)
    upsertMeta(
      'meta[property="og:description"]',
      { property: "og:description" },
      meta.description
    )
    upsertMeta('meta[property="og:type"]', { property: "og:type" }, "website")
    upsertMeta('meta[property="og:url"]', { property: "og:url" }, url)
    upsertMeta(
      'meta[property="og:image"]',
      { property: "og:image" },
      DEFAULT_OG_IMAGE
    )
    upsertMeta('meta[property="og:site_name"]', { property: "og:site_name" }, SITE_NAME)
    upsertMeta('meta[name="twitter:card"]', { name: "twitter:card" }, "summary_large_image")
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title" }, meta.title)
    upsertMeta(
      'meta[name="twitter:description"]',
      { name: "twitter:description" },
      meta.description
    )
    upsertMeta(
      'meta[name="twitter:image"]',
      { name: "twitter:image" },
      DEFAULT_OG_IMAGE
    )
    upsertLink("canonical", url)
  }, [route])
}
