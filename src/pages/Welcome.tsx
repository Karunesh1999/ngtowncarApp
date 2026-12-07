import { useRef, useState } from "react";
import { Check, ChevronRight, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CarArt from "@/components/CarArt";
import { useStore } from "@/lib/store";

function SlideToStart({ onDone }: { onDone: () => void }) {
  const track = useRef<HTMLDivElement>(null);
  const [x, setX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const start = useRef({ px: 0, max: 0, moved: false });

  const down = (e: React.PointerEvent) => {
    const w = track.current?.clientWidth ?? 300;
    start.current = { px: e.clientX, max: w - 48 - 16, moved: false };
    setDragging(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    if (!dragging) return;
    const dx = Math.max(0, Math.min(start.current.max, e.clientX - start.current.px));
    if (dx > 4) start.current.moved = true;
    setX(dx);
  };
  const up = () => {
    setDragging(false);
    if (!start.current.moved || x > start.current.max * 0.7) {
      setX(start.current.max);
      onDone();
    } else setX(0);
  };

  return (
    <div ref={track} className="relative flex h-[68px] items-center rounded-full bg-card p-2 shadow-float">
      <div
        role="button"
        tabIndex={0}
        aria-label="Slide or tap to get started"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onDone()}
        style={{ transform: `translateX(${x}px)`, transition: dragging ? "none" : "transform .25s" }}
        className="z-10 flex h-12 w-12 cursor-grab touch-none items-center justify-center rounded-full bg-primary"
      >
        <Check className="h-5 w-5" />
      </div>
      <span className="absolute inset-x-0 text-center text-[15px] font-medium">Get Started</span>
      <div className="absolute right-5 flex text-muted-foreground">
        <ChevronRight className="chev-1 -mr-2.5 h-5 w-5" />
        <ChevronRight className="chev-2 -mr-2.5 h-5 w-5" />
        <ChevronRight className="chev-3 h-5 w-5" />
      </div>
    </div>
  );
}

export default function Welcome() {
  const nav = useNavigate();
  const { finishOnboarding } = useStore();
  const go = () => {
    finishOnboarding();
    nav("/login", { replace: true });
  };
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-background px-6 pb-safe pt-[max(3rem,env(safe-area-inset-top))]">
      <h1 className="text-[44px] leading-[1.08] tracking-tight">
        <span className="block font-light text-[#b9b9bf]">Your Ride,</span>
        <span className="block font-semibold">On Time,</span>
        <span className="block font-semibold">Every Time</span>
      </h1>

      <div className="relative mt-4 flex-1">
        {/* yellow road */}
        <div
          className="absolute -right-6 bottom-[12%] h-[26%] w-[88%] bg-primary"
          style={{ clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0 100%)", transform: "skewX(-14deg)" }}
        />
        <div className="absolute bottom-[17%] right-[12%] flex gap-4 text-foreground">
          <ChevronRight className="h-7 w-7" strokeWidth={3} />
          <ChevronRight className="-ml-3 h-7 w-7" strokeWidth={3} />
        </div>
        {/* bubble */}
        <div className="absolute right-0 top-[8%] z-10 flex items-center gap-3 rounded-[1.5rem] bg-card py-2 pl-2 pr-5 shadow-soft">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary">
            <Clock className="h-5 w-5" />
          </span>
          <span className="text-[13px] font-medium leading-tight">
            20+ Years
            <br />
            In Seattle
          </span>
          <span className="absolute -bottom-1.5 left-8 h-4 w-4 rotate-45 bg-card" />
        </div>
        <CarArt body="sedan" color="#FED95B" className="absolute -left-8 bottom-[17%] w-[118%] max-w-none drop-shadow-xl" />
      </div>

      <SlideToStart onDone={go} />
    </div>
  );
}
