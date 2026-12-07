import { useState } from "react";
import { Eye, EyeOff, Lock, Mail, Phone, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CarArt from "@/components/CarArt";
import { useStore } from "@/lib/store";

function Field({ icon: Icon, label, ...props }: { icon: typeof Mail; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <Label>{label}</Label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted-foreground" />
        <Input className="pl-11" {...props} />
      </div>
    </div>
  );
}

export default function Login() {
  const nav = useNavigate();
  const { signIn } = useStore();
  const [show, setShow] = useState(false);
  const [tab, setTab] = useState("in");
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    signIn({
      email: form.email || undefined,
      name: tab === "up" && form.name ? form.name : undefined,
      phone: tab === "up" && form.phone ? form.phone : undefined,
    });
    nav("/", { replace: true });
  };

  return (
    <div className="no-scrollbar h-full overflow-y-auto px-6 pb-safe pt-[max(2.5rem,env(safe-area-inset-top))]">
      <div className="mb-6 flex h-36 items-center justify-center rounded-[2rem] bg-card shadow-soft">
        <CarArt body="sedan" color="#1c1c21" className="w-[70%]" />
      </div>
      <h1 className="text-[28px] font-semibold leading-tight">Welcome to NG Town Car</h1>
      <p className="mb-5 mt-1 text-sm text-muted-foreground">Sign in to book rides and manage your trips.</p>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="in">Sign in</TabsTrigger>
          <TabsTrigger value="up">Create account</TabsTrigger>
        </TabsList>
        <form onSubmit={submit}>
          <div className="mt-5 space-y-4">
            <TabsContent value="up" className="mt-0 space-y-4">
              <Field icon={User} label="Full name" placeholder="Alex Morgan" value={form.name} onChange={set("name")} autoComplete="name" />
              <Field icon={Phone} label="Phone" placeholder="(206) 555-0100" type="tel" value={form.phone} onChange={set("phone")} autoComplete="tel" />
            </TabsContent>
            <Field icon={Mail} label="Email" type="email" placeholder="you@example.com" value={form.email} onChange={set("email")} autoComplete="email" />
            <div>
              <Label>Password</Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted-foreground" />
                <Input className="px-11" type={show ? "text" : "password"} placeholder="••••••••" value={form.password} onChange={set("password")} autoComplete="current-password" />
                <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {show ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
                </button>
              </div>
            </div>
          </div>
          <Button type="submit" size="lg" className="mt-6 w-full">
            {tab === "in" ? "Sign in" : "Create account"}
          </Button>
        </form>
      </Tabs>

      <Button variant="ghost" className="mt-2 w-full" onClick={() => { signIn(); nav("/", { replace: true }); }}>
        Continue as guest
      </Button>
      <p className="mt-4 text-center text-xs text-muted-foreground">Demo sign-in: no account is created and nothing leaves your device.</p>
    </div>
  );
}
