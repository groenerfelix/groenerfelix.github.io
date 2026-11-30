import { Component, type ErrorInfo, type ReactNode } from "react"

import { LinkButton } from "@/components/ui/button"

type ErrorBoundaryProps = {
  children: ReactNode
}

type ErrorBoundaryState = {
  hasError: boolean
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Portfolio render error:", error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto flex min-h-[60svh] w-full max-w-360 flex-col justify-center px-4 py-32 md:px-16">
          <div className="max-w-2xl space-y-6">
            <p className="text-sm text-primary">Something went wrong</p>
            <h1 className="text-5xl font-semibold tracking-tight text-foreground">
              This page failed to load.
            </h1>
            <p className="text-xl leading-8 text-muted-foreground">
              Try returning home, or refresh the page.
            </p>
            <LinkButton
              href="/"
              onClick={(event) => {
                event.preventDefault()
                this.setState({ hasError: false })
                window.location.assign("/")
              }}
            >
              Return home
            </LinkButton>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
