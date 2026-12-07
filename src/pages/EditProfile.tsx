import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ScreenHeader from "@/components/ScreenHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useStore } from "@/lib/store";

export default function EditProfile() {
  const { user, setUser } = useStore();
  const nav = useNavigate();
  const [f, setF] = useState(user);
  return (
    <div className="flex h-full flex-col">
      <ScreenHeader title="Edit profile" />
      <form className="flex flex-1 flex-col px-5 pb-safe" onSubmit={(e) => { e.preventDefault(); setUser(f); nav(-1); }}>
        <div className="space-y-4">
          <div><Label htmlFor="n">Full name</Label><Input id="n" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required /></div>
          <div><Label htmlFor="e">Email</Label><Input id="e" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required /></div>
          <div><Label htmlFor="p">Phone</Label><Input id="p" type="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></div>
        </div>
        <Button type="submit" size="lg" className="mt-auto w-full">Save changes</Button>
      </form>
    </div>
  );
}
