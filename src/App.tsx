import { useCallback, useEffect, useRef, useState } from "react"

import { ErrorBoundary } from "@/components/error-boundary"
import { SiteHeader } from "@/components/site-header"
import { LinkButton } from "@/components/ui/button"
import { useDocumentMeta } from "@/hooks/use-document-meta"
import { usePathRoute } from "@/hooks/use-path-route"
import { shouldHandleClientNavigation } from "@/lib/client-nav"
import { clickedOn } from "@/lib/umami"
import { CvPage } from "@/pages/cv-page"
import { LandingPage } from "@/pages/landing-page"
import { ProjectsPage } from "@/pages/projects-page"
import { getStoryBySlug } from "@/stories/registry"
import type { NavigableRoute, RouteId } from "@/types/content"

function NotFoundPage({ onNavigate }: { onNavigate: (route: RouteId) => void }) {
  return (
    <div className="mx-auto flex min-h-[60svh] w-full max-w-360 flex-col justify-center px-4 py-32 md:px-16">
      <div className="max-w-2xl space-y-6">
        <p className="text-sm tracking-[0.2em] text-primary uppercase">
          Page not found
        </p>
        <h1 className="text-5xl font-semibold tracking-tight text-foreground">
          This page is not part of the portfolio.
        </h1>
        <p className="text-xl leading-8 text-muted-foreground">
          The route may have moved, or the story may not be published yet.
        </p>
        <LinkButton
          href="/"
          onClick={(event) => {
            if (!shouldHandleClientNavigation(event)) {
              return
            }

            event.preventDefault()
            onNavigate("home")
          }}
        >
          Return home
        </LinkButton>
      </div>
    </div>
  )
}

function App() {
  const { route, navigate } = usePathRoute()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const mainRef = useRef<HTMLElement>(null)
  const previousRouteKeyRef = useRef<string | null>(null)

  useDocumentMeta(route)

  const handleNavigate = useCallback(
    (nextRoute: NavigableRoute) => {
      setMobileMenuOpen(false)
      navigate(nextRoute)
    },
    [navigate]
  )

  useEffect(() => {
    const routeKey =
      route.kind === "story"
        ? `story:${route.slug}`
        : route.kind === "not-found"
          ? `not-found:${window.location.pathname}`
          : route.kind

    if (
      previousRouteKeyRef.current !== null &&
      previousRouteKeyRef.current !== routeKey
    ) {
      mainRef.current?.focus({ preventScroll: true })
    }

    previousRouteKeyRef.current = routeKey
  }, [route])

  const activeRoute =
    route.kind === "home" || route.kind === "projects" || route.kind === "cv"
      ? route.kind
      : null
  const story = route.kind === "story" ? getStoryBySlug(route.slug) : undefined
  const StoryComponent = story?.Component
  const showNotFound =
    route.kind === "not-found" || (route.kind === "story" && !StoryComponent)

  return (
    <div className="min-h-svh bg-background text-foreground">
      <a
        className="bg-primary text-primary-foreground focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-3 focus:py-2 focus:outline-none sr-only focus:not-sr-only"
        href="#main-content"
      >
        Skip to content
      </a>

      <SiteHeader
        activeRoute={activeRoute}
        mobileMenuOpen={mobileMenuOpen}
        onCloseMenu={() => setMobileMenuOpen(false)}
        onNavigate={handleNavigate}
        onToggleMenu={() => setMobileMenuOpen((open) => !open)}
      />

      <main
        className="relative z-10 outline-none"
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
      >
        <ErrorBoundary>
          {route.kind === "home" ? (
            <LandingPage onNavigate={handleNavigate} />
          ) : null}
          {route.kind === "projects" ? <ProjectsPage /> : null}
          {route.kind === "cv" ? <CvPage /> : null}
          {StoryComponent ? <StoryComponent /> : null}
          {showNotFound ? <NotFoundPage onNavigate={handleNavigate} /> : null}
        </ErrorBoundary>
      </main>

      <footer className="relative z-10 mt-16 flex w-full flex-col items-center gap-2 border-t border-border py-4 text-sm text-muted-foreground">
        <a
          className="cursor-pointer transition-colors hover:text-foreground"
          data-umami-event={clickedOn("Footer: Email")}
          href="mailto:fgroener@asu.edu"
        >
          fgroener@asu.edu
        </a>
        <p>Last updated in December 2026</p>
      </footer>
    </div>
  )
}

export default App
