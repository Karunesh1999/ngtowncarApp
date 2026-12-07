import { Bell, CalendarCheck, ChevronRight, Heart, HelpCircle, LogOut, MessageCircle, Phone, Sparkles, Tag, UserPen, Car } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import ScreenHeader, { Card } from "@/components/ScreenHeader";
import { Switch } from "@/components/ui/switch";
import { useStore } from "@/lib/store";

const initials = (n?: string) =>
  (n ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase() || "?";

export default function Profile() {
  const { user, trips, favorites, prefs, setPrefs, signOut } = useStore();
  const nav = useNavigate();

  if (!user) return null;

  const menu = [
    { to: "/profile/edit", icon: UserPen, label: "Edit profile" },
    { to: "/rates", icon: Tag, label: "Rates" },
    { to: "/trips", icon: CalendarCheck, label: "Trips" },
    { to: "/favorites", icon: Heart, label: "Favorites" },
    { to: "/services", icon: Car, label: "Our services" },
    { to: "/notifications", icon: Bell, label: "Notifications" },
    { to: "/messages", icon: MessageCircle, label: "Messages" },
    { to: "/contact", icon: Phone, label: "Contact us" },
    { to: "/about", icon: HelpCircle, label: "About & reviews" },
  ];

  return (
    <div>
      <ScreenHeader title="Profile" back={false} />
      <div className="space-y-4 px-5">
        <Card className="flex flex-col items-center p-6">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-2xl font-semibold">
            {initials(user?.name)}
          </span>
          <p className="mt-3 text-lg font-semibold">{user?.name || "Guest"}</p>
          <p className="text-[13px] text-muted-foreground">{user?.email}</p>
          <div className="mt-5 grid w-full grid-cols-2 gap-3">
            <div className="rounded-2xl bg-secondary py-3 text-center">
              <p className="text-xl font-semibold">{trips.length}</p>
              <p className="text-xs text-muted-foreground">Trips</p>
            </div>
            <div className="rounded-2xl bg-secondary py-3 text-center">
              <p className="text-xl font-semibold">{favorites.length}</p>
              <p className="text-xs text-muted-foreground">Favorites</p>
            </div>
          </div>
        </Card>

        <Card className="p-2">
          {menu.map((m) => (
            <Link key={m.to} to={m.to} className="flex items-center gap-3 rounded-2xl px-3 py-3 transition-colors hover:bg-secondary">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                <m.icon className="h-[18px] w-[18px]" />
              </span>
              <span className="flex-1 text-[15px] font-medium">{m.label}</span>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </Link>
          ))}
        </Card>

        <Card className="space-y-4 p-5">
          <h2 className="flex items-center gap-2 text-[15px] font-semibold">
            <Sparkles className="h-4 w-4" /> Preferences
          </h2>
          {([
            ["reminders", "Ride reminders", "Pickup times and chauffeur details"],
            ["sms", "SMS updates", "Text messages from dispatch"],
            ["promos", "Offers & news", "Occasional special offers"],
          ] as const).map(([k, label, hint]) => (
            <div key={k} className="flex items-center justify-between gap-4">
              <div>
                <p id={`l-${k}`} className="text-sm font-medium">{label}</p>
                <p className="text-xs text-muted-foreground">{hint}</p>
              </div>
              <Switch aria-labelledby={`l-${k}`} checked={prefs[k]} onCheckedChange={(c) => setPrefs({ [k]: c })} />
            </div>
          ))}
        </Card>

        <button
          onClick={() => {
            signOut();
            nav("/login", { replace: true });
          }}
          className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-card text-[15px] font-medium text-destructive shadow-soft"
        >
          <LogOut className="h-[18px] w-[18px]" /> Sign out
        </button>
      </div>
    </div>
  );
}