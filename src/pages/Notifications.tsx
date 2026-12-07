import { Car, Info, Star, Tag } from "lucide-react";
import ScreenHeader, { Card, IconBubble } from "@/components/ScreenHeader";
import { NOTIFICATIONS } from "@/lib/data";

const icons = { ride: Car, tag: Tag, star: Star, info: Info };

export default function Notifications() {
  return (
    <div className="no-scrollbar h-full overflow-y-auto pb-10">
      <ScreenHeader title="Notifications" />
      <ul className="space-y-3 px-5">
        {NOTIFICATIONS.map((n) => {
          const Icon = icons[n.icon];
          return (
            <li key={n.id}>
              <Card className="flex gap-3 p-4">
                <IconBubble><Icon className="h-5 w-5" /></IconBubble>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[15px] font-semibold leading-tight">{n.title}</p>
                    <span className="shrink-0 text-[11px] text-muted-foreground">{n.time}</span>
                  </div>
                  <p className="mt-1 text-[13px] text-muted-foreground">{n.text}</p>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
