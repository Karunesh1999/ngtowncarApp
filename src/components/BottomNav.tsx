import { Briefcase, Home, MessageSquare, User } from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

const items = [
  { to: "/", icon: Home, label: "Home", end: true },
  { to: "/services", icon: Briefcase, label: "Services" },
  { to: "/profile", icon: User, label: "Profile" },
  { to: "/messages", icon: MessageSquare, label: "Messages" },
];

export default function BottomNav() {
  return (
    <nav
      aria-label="Main"
      className="absolute inset-x-0 bottom-0 z-30 flex justify-center px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-6 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none"
    >
      <ul className="pointer-events-auto flex w-full max-w-[300px] items-center justify-between rounded-full bg-card px-2.5 py-1.5 shadow-float">
        {items.map(({ to, icon: Icon, label, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              aria-label={label}
              className={({ isActive }) =>
                cn(
                  "flex h-12 w-12 items-center justify-center rounded-full transition-all",
                  isActive ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground/80 hover:bg-accent"
                )
              }
            >
              <Icon className="h-[19px] w-[19px]" strokeWidth={2} />
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
