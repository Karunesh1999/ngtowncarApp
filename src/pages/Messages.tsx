import { useEffect, useRef, useState } from "react";
import { Phone, Send } from "lucide-react";
import ScreenHeader, { RoundButton } from "@/components/ScreenHeader";
import { COMPANY } from "@/lib/data";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function Messages() {
  const { messages, sendMessage } = useStore();
  const [text, setText] = useState("");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => end.current?.scrollIntoView({ behavior: "smooth" }), [messages.length]);

  return (
    <div className="flex h-full flex-col">
      <ScreenHeader
        title="Dispatch"
        right={<a href={COMPANY.phoneHref} aria-label="Call dispatch"><RoundButton tabIndex={-1} aria-hidden><Phone className="h-[18px] w-[18px]" /></RoundButton></a>}
      />
      <div className="no-scrollbar flex-1 space-y-3 overflow-y-auto px-5 pb-4" aria-live="polite">
        {messages.map((m) => (
          <div key={m.id} className={cn("flex", m.from === "me" ? "justify-end" : "justify-start")}>
            <div className={cn("max-w-[80%] rounded-3xl px-4 py-3 text-sm leading-relaxed", m.from === "me" ? "rounded-br-lg bg-primary" : "rounded-bl-lg bg-card shadow-soft")}>
              {m.text}
              <p className="mt-1 text-[10px] text-foreground/50">{new Date(m.at).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}</p>
            </div>
          </div>
        ))}
        <div ref={end} />
      </div>
      <form
        className="flex gap-2 px-5 pb-safe pt-2"
        onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return; sendMessage(text.trim()); setText(""); }}
      >
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message" aria-label="Message" className="h-12 flex-1 rounded-full bg-card px-5 text-sm shadow-soft placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
        <button type="submit" aria-label="Send" className="flex h-12 w-12 items-center justify-center rounded-full bg-primary"><Send className="h-5 w-5" /></button>
      </form>
    </div>
  );
}
