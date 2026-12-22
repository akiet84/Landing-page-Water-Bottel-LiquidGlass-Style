import {
  GlassAccordion,
  GlassAccordionClose,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionList,
  GlassAccordionNext,
  GlassAccordionPrevious,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion';
import { BOUTIQUE_LOCATIONS, FAQ_ENTRIES, PROVENANCE_MILESTONES } from '@/data/valeron';

export function HeritageAndFaq() {
  return (
    <section
      id="heritage"
      className="caustic-band-bg reveal-on-scroll relative border-y border-slate-900/10 py-20 sm:py-24 lg:py-28 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Part 1: Provenance Timeline — GlassAccordion variant="pills" */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.22em] text-sky-800 uppercase dark:text-sky-300">
              Heritage & Provenance
            </p>
            <h2 className="font-display mt-2 text-[clamp(2rem,3.6vw,3.1rem)] leading-tight font-normal text-slate-950 dark:text-white">
              Unchanged since 1892.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
              Select any milestone pill to expand the chronicle from the alpine survey of 1892 to
              our closed-loop optical flint foundry. Use the floating controls to glide between
              chapters.
            </p>

            {/* Boutiques Summary */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {BOUTIQUE_LOCATIONS.map((shop) => (
                <div
                  key={shop.id}
                  className="rounded-2xl border border-slate-900/10 bg-white/55 p-4 dark:border-white/12 dark:bg-slate-950/45"
                >
                  <p className="font-display text-lg font-medium text-slate-950 dark:text-white">
                    {shop.city}
                  </p>
                  <p className="text-[11px] tracking-[0.12em] text-sky-800 uppercase dark:text-sky-300">
                    {shop.country}
                  </p>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                    {shop.hours}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <GlassAccordion variant="pills" defaultValue={['origin-1892']} collapsible>
              <GlassAccordionList className="flex flex-wrap gap-2">
                {PROVENANCE_MILESTONES.map((step) => (
                  <GlassAccordionItem key={step.id} value={step.id}>
                    <GlassAccordionTrigger>
                      {step.year} · {step.elevation}
                    </GlassAccordionTrigger>
                    <GlassAccordionContent>
                      <div className="space-y-3 p-1">
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs font-semibold tracking-[0.16em] text-sky-800 uppercase dark:text-sky-300">
                            {step.year} Archive
                          </span>
                          <span className="rounded-full bg-slate-900/6 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:bg-white/10 dark:text-slate-200">
                            {step.elevation}
                          </span>
                        </div>
                        <h3 className="font-display text-2xl font-medium text-slate-950 dark:text-white">
                          {step.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                          {step.summary}
                        </p>
                        <p className="text-xs font-medium text-sky-900 dark:text-sky-300">
                          {step.highlight}
                        </p>
                      </div>
                    </GlassAccordionContent>
                  </GlassAccordionItem>
                ))}
              </GlassAccordionList>

              <div className="mt-4 flex items-center gap-2">
                <GlassAccordionPrevious aria-label="Previous milestone" />
                <GlassAccordionNext aria-label="Next milestone" />
                <GlassAccordionClose aria-label="Close milestone card" />
              </div>
            </GlassAccordion>
          </div>
        </div>

        {/* Part 2: Concierge FAQ — GlassAccordion variant="tiles" */}
        <div id="faq" className="mt-20 border-t border-slate-900/10 pt-16 dark:border-white/12">
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 text-center">
              <p className="text-xs font-medium tracking-[0.22em] text-sky-800 uppercase dark:text-sky-300">
                Frequently Asked Questions
              </p>
              <h2 className="font-display mt-2 text-[clamp(1.85rem,3vw,2.6rem)] font-normal text-slate-950 dark:text-white">
                Cellar notes &amp; stewardship.
              </h2>
            </div>

            <GlassAccordion variant="tiles" defaultValue={['faq-source']} collapsible>
              {FAQ_ENTRIES.map((faq) => (
                <GlassAccordionItem key={faq.id} value={faq.id}>
                  <GlassAccordionTrigger>{faq.question}</GlassAccordionTrigger>
                  <GlassAccordionContent>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {faq.answer}
                    </p>
                  </GlassAccordionContent>
                </GlassAccordionItem>
              ))}
            </GlassAccordion>
          </div>
        </div>
      </div>
    </section>
  );
}
