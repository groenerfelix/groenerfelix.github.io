import { useEffect, useId, useRef, type MouseEvent } from "react"
import { Menu, X } from "lucide-react"

import { getRoutePath } from "@/hooks/use-path-route"
import { shouldHandleClientNavigation } from "@/lib/client-nav"
import { cn } from "@/lib/utils"
import type { NavigableRoute, RouteId } from "@/types/content"
type SiteHeaderProps = {
  activeRoute: RouteId | null
  mobileMenuOpen: boolean
  onToggleMenu: () => void
  onCloseMenu: () => void
  onNavigate: (route: NavigableRoute) => void
}

const links: { label: string; route: RouteId }[] = [
  { label: "Home", route: "home" },
  { label: "Projects", route: "projects" },
  { label: "CV", route: "cv" },
]

export function SiteHeader({
  activeRoute,
  mobileMenuOpen,
  onToggleMenu,
  onCloseMenu,
  onNavigate,
}: SiteHeaderProps) {
  const mobileNavId = useId()
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!mobileMenuOpen) {
      return
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseMenu()
        menuButtonRef.current?.focus()
      }
    }

    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [mobileMenuOpen, onCloseMenu])

  const handleNavClick =
    (route: RouteId) => (event: MouseEvent<HTMLAnchorElement>) => {
      if (!shouldHandleClientNavigation(event)) {
        return
      }

      event.preventDefault()
      onNavigate(route)
    }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl select-none">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-12 py-4">
        <a
          className="group cursor-pointer text-left"
          data-umami-event="nav-home"
          data-umami-event-location="header-brand"
          href="/"
          onClick={handleNavClick("home")}
        >
          <div className="text-sm leading-3 tracking-[0.2em] text-primary uppercase transition-all duration-300 group-hover:text-foreground">
            Felix Gr&ouml;ner
          </div>
          <div className="text-sm text-muted-foreground transition-all duration-300 group-hover:brightness-120">
            Human-LLM Interaction Researcher
          </div>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.route}
              aria-current={activeRoute === link.route ? "page" : undefined}
              className={cn(
                "text-sm transition-colors hover:text-primary",
                activeRoute === link.route
                  ? "cursor-default text-primary"
                  : "cursor-pointer text-muted-foreground"
              )}
              data-umami-event={`nav-${link.route}`}
              data-umami-event-location="header"
              href={getRoutePath(link.route)}
              onClick={handleNavClick(link.route)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          ref={menuButtonRef}
          aria-controls={mobileNavId}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation"
          className="inline-flex size-10 cursor-pointer items-center justify-center border border-white/10 text-foreground transition-colors hover:border-primary/50 hover:text-primary md:hidden"
          onClick={onToggleMenu}
          type="button"
        >
          {mobileMenuOpen ? (
            <X className="size-4" />
          ) : (
            <Menu className="size-4" />
          )}
        </button>
      </div>

      {mobileMenuOpen ? (
        <div
          className="border-t border-white/8 px-5 py-3 md:hidden"
          id={mobileNavId}
        >
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {links.map((link) => (
              <a
                key={link.route}
                aria-current={activeRoute === link.route ? "page" : undefined}
                className={cn(
                  "border-b border-white/6 py-3 text-left text-sm transition-colors hover:text-primary",
                  activeRoute === link.route
                    ? "cursor-default text-primary"
                    : "cursor-pointer text-muted-foreground"
                )}
                data-umami-event={`nav-${link.route}`}
                data-umami-event-location="mobile"
                href={getRoutePath(link.route)}
                onClick={handleNavClick(link.route)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
