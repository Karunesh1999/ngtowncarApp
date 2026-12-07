import { useState } from "react";
import { ChevronDown, Star } from "lucide-react";
import ScreenHeader, { Card, Section } from "@/components/ScreenHeader";
import CarArt from "@/components/CarArt";
import { COMPANY, FAQ, TESTIMONIALS, WHY_US } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function About() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="no-scrollbar h-full overflow-y-auto pb-10">
      <ScreenHeader title="About us" />
      <div className="space-y-6">
        <div className="px-5">
          <Card className="p-5">
            <div className="mb-4 flex h-32 items-center justify-center rounded-[1.4rem] bg-secondary"><CarArt body="sedan" color="#1c1c21" className="w-[66%]" /></div>
            <h2 className="text-[22px] font-semibold leading-tight">{COMPANY.fullName}</h2>
            <p className="mt-1 text-sm font-medium">{COMPANY.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Elegant, dependable transportation in Seattle for more than 20 years. We specialize in on-time rides across the city and happily drive to surrounding cities, whether you travel for business, an event or an airport transfer.
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[["20+", "Years"], ["24/7", "Dispatch"], ["5.0", "Reviews"]].map(([a, b]) => (
                <div key={b} className="rounded-2xl bg-secondary py-3"><p className="text-lg font-semibold">{a}</p><p className="text-xs text-muted-foreground">{b}</p></div>
              ))}
            </div>
          </Card>
        </div>

        <Section title="Why ride with us">
          <div className="space-y-2.5">
            {WHY_US.map((w) => (
              <Card key={w.title} className="p-4"><p className="text-[15px] font-semibold">{w.title}</p><p className="mt-0.5 text-[13px] text-muted-foreground">{w.text}</p></Card>
            ))}
          </div>
        </Section>

        <section>
          <h2 className="mb-3 px-5 text-[17px] font-semibold">What clients say</h2>
          <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1">
            {TESTIMONIALS.map((t) => (
              <Card key={t.name} className="w-[82%] shrink-0 snap-center p-5">
                <div className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-primary text-primary" />)}
                </div>
                <p className="mt-3 text-sm leading-relaxed">{t.text}</p>
                <p className="mt-3 text-[13px] font-semibold">{t.name}</p>
              </Card>
            ))}
          </div>
        </section>

        <Section title="FAQ">
          <div className="space-y-2.5">
            {FAQ.map((f, i) => (
              <Card key={f.q} className="p-0">
                <button className="flex w-full items-center justify-between gap-3 p-4 text-left" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                  <span className="text-sm font-semibold">{f.q}</span>
                  <ChevronDown className={cn("h-4 w-4 shrink-0 transition-transform", open === i && "rotate-180")} />
                </button>
                {open === i && <p className="px-4 pb-4 text-[13px] leading-relaxed text-muted-foreground">{f.a}</p>}
              </Card>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}
