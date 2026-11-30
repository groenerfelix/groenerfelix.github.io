import { DevelopmentSVG, DesignSVG, ResearchSVG } from "@/components/svg"
import { Separator } from "@/components/ui/separator"

const developmentCycleSvgClass =
  "mx-auto h-auto w-full max-w-[67vw] text-muted-foreground transition-colors duration-500 group-hover:text-primary"

export function OverviewGraphics() {
  return (
    <section className="space-y-10 md:space-y-16" id="philosophy">
      <div className="space-y-2">
        <h2 className="text-4xl font-medium tracking-tighter text-balance sm:text-5xl">
          My Philosophy
        </h2>
        <p className="text-xl tracking-tight text-balance text-muted-foreground sm:text-2xl">
          Designing for minimal friction, maximal integrity, and appropriate trust
        </p>
      </div>
      <div className="grid w-full max-w-full grid-cols-1 gap-10 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] md:items-stretch md:gap-x-8 md:gap-y-4">
        <div className="group mx-auto space-y-6">
          <ResearchSVG className={developmentCycleSvgClass} />
          <div>
            <h3 className="px-2 leading-10">Human Factors Research</h3>
            <p className="px-2 text-muted-foreground md:text-balance">
              Identifying contextual user needs, expectations, and intentions through quantitative & qualitative experiments.
            </p>
          </div>
        </div>
        <Separator orientation="vertical" className="hidden md:block" />
        <div className="group mx-auto space-y-6">
          <DesignSVG className={developmentCycleSvgClass} />
          <div>
            <h3 className="px-2 leading-10">Intuitive Interaction Paradigms</h3>
            <p className="px-2 text-muted-foreground md:text-balance">
              Creating enriching experiences and respecting
              cognitive patterns while guiding towards appropriate use.
            </p>
          </div>
        </div>
        <Separator orientation="vertical" className="hidden md:block" />
        <div className="group mx-auto space-y-6">
          <DevelopmentSVG className={developmentCycleSvgClass} />
          <div>
            <h3 className="px-2 leading-10">
              People and Values
            </h3>
            <p className="px-2 text-muted-foreground md:text-balance">
              Retaining people's control and ownership by championing explainability and traceability.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
