import type { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

export function RoundButton({ className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-card shadow-soft transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
      {...props}
    />
  );
}

type Props = { title: string; right?: ReactNode; className?: string; back?: boolean };

export default function ScreenHeader({ title, right, className, back = true }: Props) {
  const nav = useNavigate();
  return (
    <header className={cn("flex items-center justify-between px-5 pb-3 pt-[max(1.25rem,env(safe-area-inset-top))]", className)}>
      {back ? (
        <RoundButton aria-label="Go back" onClick={() => nav(-1)}>
          <ChevronLeft className="h-5 w-5" />
        </RoundButton>
      ) : (
        <span className="h-11 w-11" />
      )}
      <h1 className="text-[17px] font-semibold">{title}</h1>
      {right ?? <span className="h-11 w-11" />}
    </header>
  );
}

export function Section({ title, action, children, className }: { title: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("px-5", className)}>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-[17px] font-semibold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-[1.75rem] bg-card p-4 shadow-soft", className)} {...props} />;
}

export function IconBubble({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground", className)}>
      {children}
    </span>
  );
}

export function EmptyState({ icon, title, text, action }: { icon: ReactNode; title: string; text: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center px-8 py-16 text-center">
      <span className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-card text-muted-foreground shadow-soft">{icon}</span>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mb-6 mt-1 text-sm text-muted-foreground">{text}</p>
      {action}
    </div>
  );
}
