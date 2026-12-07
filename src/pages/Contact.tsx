import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import ScreenHeader, { Card, IconBubble } from "@/components/ScreenHeader";
import { Button } from "@/components/ui/button";
import { COMPANY } from "@/lib/data";

export default function Contact() {
  const rows = [
    { icon: Phone, label: "Call us 24/7", value: COMPANY.phone, href: COMPANY.phoneHref },
    { icon: Mail, label: "Email", value: COMPANY.email, href: `mailto:${COMPANY.email}` },
    { icon: MapPin, label: "Office", value: COMPANY.address, href: COMPANY.mapsHref },
    { icon: Clock, label: "Hours", value: "Open 24 hours, 7 days a week" },
  ];
  return (
    <div className="no-scrollbar h-full overflow-y-auto pb-10">
      <ScreenHeader title="Contact us" />
      <div className="space-y-3 px-5">
        {rows.map((r) => {
          const inner = (
            <Card className="flex items-center gap-3 p-3 pr-5">
              <IconBubble className="h-12 w-12"><r.icon className="h-5 w-5" /></IconBubble>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted-foreground">{r.label}</p>
                <p className="truncate text-[15px] font-semibold">{r.value}</p>
              </div>
            </Card>
          );
          return r.href ? <a key={r.label} href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="block">{inner}</a> : <div key={r.label}>{inner}</div>;
        })}
        <Button asChild size="lg" className="mt-2 w-full"><Link to="/messages"><MessageCircle /> Send a message</Link></Button>
        <Button asChild variant="outline" size="lg" className="w-full"><a href={COMPANY.bookingSite} target="_blank" rel="noreferrer"><ExternalLink /> Open web booking</a></Button>
        <div className="flex flex-wrap justify-center gap-2 pt-3">
          {COMPANY.social.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="rounded-full bg-card px-4 py-2 text-[13px] font-medium shadow-soft">{s.label}</a>
          ))}
        </div>
      </div>
    </div>
  );
}
