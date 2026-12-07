import { Bell } from "lucide-react";
import { Link } from "react-router-dom";
import VehicleCard from "@/components/VehicleCard";
import { COMPANY, VEHICLES } from "@/lib/data";

export default function Home() {
  return (
    <div>
      <header className="flex items-center justify-between px-5 pb-4 pt-[max(1.25rem,env(safe-area-inset-top))]">
        <div className="flex items-center gap-3">
          <img
            src="/images/logo.png"
            alt={COMPANY.fullName}
            className="h-11 w-auto rounded-xl bg-black px-2.5 py-1 object-contain shadow-soft"
          />
        </div>
        <Link
          to="/notifications"
          aria-label="Notifications"
          className="relative flex h-11 w-11 items-center justify-center rounded-full bg-card shadow-soft transition-transform active:scale-95"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-primary ring-2 ring-card" />
        </Link>
      </header>

      <section className="mt-1">
        <h2 className="mb-3 px-5 text-[16px] font-semibold">Featured Cars</h2>
        <div className="no-scrollbar flex gap-3 overflow-x-auto px-5 pb-1">
          {VEHICLES.map((v) => (
            <VehicleCard key={v.id} v={v} compact />
          ))}
        </div>
      </section>

      <div className="mt-4 grid grid-cols-2 gap-3 px-5">
        <Link to="/services" className="rounded-[1.75rem] bg-primary p-4 shadow-soft">
          <p className="text-[15px] font-semibold leading-tight">Our services</p>
          <p className="mt-1 text-xs text-foreground/70">Airport, events, groups</p>
        </Link>
        <a href={COMPANY.phoneHref} className="rounded-[1.75rem] bg-card p-4 shadow-soft">
          <p className="text-[15px] font-semibold leading-tight">Call 24/7</p>
          <p className="mt-1 text-xs text-muted-foreground">{COMPANY.phone}</p>
        </a>
      </div>
    </div>
  );
}
