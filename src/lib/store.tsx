import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Quote } from "./pricing";

export type Trip = {
  id: string;
  vehicleId: string;
  direction: "from" | "to";
  area: string;
  address: string;
  date: string;
  time: string;
  passengers: number;
  flight?: string;
  notes?: string;
  name: string;
  phone: string;
  quote: Quote;
  status: "upcoming" | "completed" | "cancelled";
  createdAt: string;
};

export type User = { name: string; email: string; phone: string };
export type Message = { id: string; from: "me" | "dispatch"; text: string; at: string };
export type Prefs = { reminders: boolean; promos: boolean; sms: boolean };

type State = {
  signedIn: boolean;
  onboarded: boolean;
  user: User;
  favorites: string[];
  trips: Trip[];
  messages: Message[];
  prefs: Prefs;
};

const emptyQuote = (base: number): Quote => {
  const gratuity = Math.round(base * 0.2 * 100) / 100;
  return { base, vehicleFee: 0, nightFee: 0, subtotal: base, gratuity, total: base + gratuity };
};

const seedTrips = (): Trip[] => {
  const d = (offset: number) => {
    const x = new Date();
    x.setDate(x.getDate() + offset);
    return x.toISOString().slice(0, 10);
  };
  return [
    {
      id: "NG-4821", vehicleId: "executive-sedan", direction: "from", area: "Bellevue", address: "1200 Bellevue Way NE",
      date: d(3), time: "14:30", passengers: 2, flight: "AS 412", name: "Alex Morgan", phone: "(206) 555-0142",
      quote: emptyQuote(70), status: "upcoming", createdAt: new Date().toISOString(),
    },
    {
      id: "NG-4630", vehicleId: "luxury-suv", direction: "to", area: "Kirkland", address: "88 Lake St S",
      date: d(-12), time: "05:15", passengers: 4, name: "Alex Morgan", phone: "(206) 555-0142",
      quote: { base: 95, vehicleFee: 20, nightFee: 0, subtotal: 115, gratuity: 23, total: 138 }, status: "completed", createdAt: new Date().toISOString(),
    },
    {
      id: "NG-4402", vehicleId: "executive-van", direction: "from", area: "Tacoma", address: "1500 Broadway",
      date: d(-40), time: "19:45", passengers: 9, name: "Alex Morgan", phone: "(206) 555-0142",
      quote: { base: 90, vehicleFee: 90, nightFee: 0, subtotal: 180, gratuity: 36, total: 216 }, status: "completed", createdAt: new Date().toISOString(),
    },
  ];
};

const initial: State = {
  signedIn: false,
  onboarded: false,
  user: { name: "Alex Morgan", email: "alex.morgan@example.com", phone: "(206) 555-0142" },
  favorites: ["executive-sedan"],
  trips: seedTrips(),
  messages: [
    { id: "m0", from: "dispatch", text: "Hi Alex, this is NG Town Car dispatch. How can we help with your ride?", at: new Date().toISOString() },
  ],
  prefs: { reminders: true, promos: false, sms: true },
};

const KEY = "ngtowncar-state-v1";

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...initial, ...JSON.parse(raw) };
  } catch {
    /* storage unavailable */
  }
  return initial;
}

type Ctx = State & {
  toggleFavorite: (id: string) => void;
  addTrip: (t: Omit<Trip, "id" | "status" | "createdAt">) => string;
  cancelTrip: (id: string) => void;
  setUser: (u: Partial<User>) => void;
  setPrefs: (p: Partial<Prefs>) => void;
  sendMessage: (text: string) => void;
  signIn: (u?: Partial<User>) => void;
  signOut: () => void;
  finishOnboarding: () => void;
};

const StoreContext = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state]);

  const toggleFavorite = useCallback((id: string) => {
    setState((s) => ({ ...s, favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [...s.favorites, id] }));
  }, []);

  const addTrip = useCallback((t: Omit<Trip, "id" | "status" | "createdAt">) => {
    const id = "NG-" + Math.floor(1000 + Math.random() * 9000);
    setState((s) => ({ ...s, trips: [{ ...t, id, status: "upcoming", createdAt: new Date().toISOString() }, ...s.trips] }));
    return id;
  }, []);

  const cancelTrip = useCallback((id: string) => {
    setState((s) => ({ ...s, trips: s.trips.map((t) => (t.id === id ? { ...t, status: "cancelled" } : t)) }));
  }, []);

  const sendMessage = useCallback((text: string) => {
    const mk = (from: Message["from"], text: string): Message => ({ id: crypto.randomUUID(), from, text, at: new Date().toISOString() });
    setState((s) => ({ ...s, messages: [...s.messages, mk("me", text)] }));
    setTimeout(() => {
      setState((s) => ({
        ...s,
        messages: [
          ...s.messages,
          mk("dispatch", "Thanks for your message. A dispatcher will reply shortly. For urgent changes, please call (206) 719-0015, we answer 24/7."),
        ],
      }));
    }, 1200);
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      ...state,
      toggleFavorite,
      addTrip,
      cancelTrip,
      sendMessage,
      setUser: (u) => setState((s) => ({ ...s, user: { ...s.user, ...u } })),
      setPrefs: (p) => setState((s) => ({ ...s, prefs: { ...s.prefs, ...p } })),
      signIn: (u) => setState((s) => ({ ...s, signedIn: true, user: { ...s.user, ...u } })),
      signOut: () => setState((s) => ({ ...s, signedIn: false })),
      finishOnboarding: () => setState((s) => ({ ...s, onboarded: true })),
    }),
    [state, toggleFavorite, addTrip, cancelTrip, sendMessage]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
