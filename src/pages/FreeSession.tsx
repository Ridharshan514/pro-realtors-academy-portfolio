import { useState, useEffect, FormEvent } from "react";
import { Clock, GraduationCap, Video, Loader2, BookOpen, Briefcase, TrendingUp, Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import StickyNav from "@/components/StickyNav";
import MinimalFooter from "@/components/MinimalFooter";
import { SEO } from "@/components/SEO";
import logo from "@/assets/pro-realtors-logo-gold.png";
import { supabase } from "@/integrations/supabase/client";
import { useDarkPageChrome } from "@/hooks/useDarkPageChrome";

const SEAT_ID = "free_session";
const FORM_TYPE = "free_session";

const SESSION_TIME = "07:00 PM";
const WHATSAPP_GROUP_LINK = import.meta.env.VITE_WHATSAPP_GROUP_FREE_SESSION || "";
const INITIAL_SEATS = 50;

// 14 August 2026 at 07:00 PM Asia/Colombo (UTC+5:30 → 13:30 UTC)
const TARGET_DATE = new Date(Date.UTC(2026, 7, 14, 13, 30, 0));
const SESSION_DATE = TARGET_DATE.toLocaleDateString("en-GB", {
  day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Colombo",
});

const INTEREST_OPTIONS = [
  { value: "Learn real estate", icon: BookOpen, description: "Master fundamentals and industry know-how" },
  { value: "Start a real estate business", icon: Briefcase, description: "Build and launch your own brokerage" },
  { value: "Property investment", icon: TrendingUp, description: "Grow wealth through smart property deals" },
];

function useCountdown(target: Date) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target.getTime() - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export default function FreeSession() {
  useDarkPageChrome();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [interests, setInterests] = useState<string[]>(["Learn real estate"]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [seatsRemaining, setSeatsRemaining] = useState<number>(INITIAL_SEATS);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from("seats")
        .select("remaining")
        .eq("id", SEAT_ID)
        .maybeSingle();
      if (!cancelled && !error && data && typeof data.remaining === "number") {
        setSeatsRemaining(data.remaining);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const { days, hours, minutes, seconds } = useCountdown(TARGET_DATE);

  const toggleInterest = (tag: string) => {
    setInterests((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!firstName.trim()) e.firstName = "First name is required";
    if (!lastName.trim()) e.lastName = "Last name is required";
    if (!email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email address";
    const digits = whatsapp.replace(/\D/g, "");
    if (!digits) e.whatsapp = "WhatsApp number is required";
    else if (digits.length < 9) e.whatsapp = "Enter at least 9 digits";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    setSubmitError("");
    if (!validate()) return;
    setSubmitting(true);
    try {
      const digits = whatsapp.replace(/\D/g, "");
      const payload = {
        formType: FORM_TYPE,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        whatsapp: `+94${digits}`,
        interests: Array.isArray(interests) ? interests : [],
        source: "website-free-session",
      };
      const { data, error } = await supabase.functions.invoke("submit-registration", {
        body: payload,
      });
      if (error || !data?.ok) {
        throw new Error("Request failed");
      }
      const { data: newCount, error: rpcErr } = await supabase.rpc("decrement_seats", { seat_id: SEAT_ID });
      if (!rpcErr && typeof newCount === "number") {
        setSeatsRemaining(newCount);
      } else {
        setSeatsRemaining((s) => Math.max(0, s - 1));
      }
      if (WHATSAPP_GROUP_LINK) {
        window.location.href = WHATSAPP_GROUP_LINK;
      } else {
        window.alert("Portfolio Demo: Registration validated and seat count updated locally. Production redirects to the webinar WhatsApp group.");
      }
    } catch (err) {
      console.error("Submit error", err);
      setSubmitError("Something went wrong. Please try again or contact us directly.");
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[hsl(0_0%_5%)]">
      <SEO
        title="Free English Real Estate Webinar"
        description="Register for Pro Realtors Academy's free introductory session on real estate. Limited seats."
        canonical="/webinar"
      />
      

      {/* Cinematic backdrop */}
      <div className="relative overflow-hidden bg-[hsl(0_0%_5%)] text-white">
        <div
          className="absolute inset-0 opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 10%, hsl(42 67% 67% / 0.4), transparent 40%), radial-gradient(circle at 80% 90%, hsl(42 67% 67% / 0.3), transparent 45%)",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />

        <main className="container mx-auto px-4 pt-6 md:pt-14 pb-20 relative">
          <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
            <img src={logo} alt="Pro Realtors Academy" className="h-16 md:h-40 w-auto mb-3 md:mb-6" />


            {/* Countdown */}
            <div className="mt-4 md:mt-10 w-full max-w-xl">
              <p className="text-[11px] md:text-sm uppercase tracking-[0.3em] font-bold text-white/80 mb-2 md:mb-4">
                Webinar begins in
              </p>
              <div className="grid grid-cols-4 gap-2 md:gap-4">
                {[
                  { label: "Days", value: days },
                  { label: "Hours", value: hours },
                  { label: "Minutes", value: minutes },
                  { label: "Seconds", value: seconds },
                ].map((u) => (
                  <div
                    key={u.label}
                    className="relative bg-white/[0.03] border border-white/10 rounded-lg p-2 md:p-4 backdrop-blur-sm transition-all hover:border-accent/50 hover:bg-white/[0.06]"
                  >
                    <div className="absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
                    <div className="font-display text-2xl md:text-5xl font-bold text-accent tabular-nums">
                      {String(u.value).padStart(2, "0")}
                    </div>
                    <div className="mt-0.5 md:mt-1 text-[9px] md:text-xs uppercase tracking-[0.2em] text-white/50">
                      {u.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Info pill */}
            <div className="mt-3 md:mt-8 flex flex-wrap items-center justify-center gap-3 md:gap-5 px-4 md:px-7 py-2 md:py-3 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-sm">
              <InfoItem icon={<Clock className="w-4 h-4 text-accent" />} text={SESSION_TIME} />
              <Divider />
              <InfoItem icon={<GraduationCap className="w-4 h-4 text-accent" />} text={SESSION_DATE} />
              <Divider />
              <InfoItem icon={<Video className="w-4 h-4 text-accent" />} text="Zoom" />
            </div>

            {/* Registration card */}
            <Card className="mt-4 md:mt-12 w-full max-w-[680px] bg-white border-0 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] text-left rounded-xl overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />
              <CardContent className="p-6 md:p-10">
                <p className="text-center text-[10px] md:text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Private Reservation
                </p>
                <h2 className="mt-2 text-center font-display font-bold text-2xl md:text-3xl text-foreground">
                  Reserve Your Seat
                </h2>
                <div className="mx-auto mt-3 w-12 h-px bg-accent" />

                <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Field label="First Name" value={firstName} onChange={setFirstName} placeholder="First Name" error={errors.firstName} />
                    <Field label="Last Name" value={lastName} onChange={setLastName} placeholder="Last Name" error={errors.lastName} />
                  </div>

                  <Field label="Email Address" type="email" value={email} onChange={setEmail} placeholder="your@email.com" error={errors.email} />

                  <div className="space-y-1.5">
                    <Label className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">WhatsApp Number</Label>
                    <div className="flex">
                      <div className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-sm text-foreground select-none">
                        <span className="mr-1.5">🇱🇰</span>+94
                      </div>
                      <Input
                        type="tel"
                        inputMode="numeric"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value.replace(/\D/g, ""))}
                        placeholder="771234567"
                        className="rounded-l-none"
                      />
                    </div>
                    {errors.whatsapp && <p className="text-xs text-destructive">{errors.whatsapp}</p>}
                  </div>

                  <div className="space-y-3">
                    <Label className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Area of Interest</Label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {INTEREST_OPTIONS.map(({ value, icon: Icon, description }) => {
                        const selected = interests.includes(value);
                        return (
                          <button
                            type="button"
                            key={value}
                            onClick={() => toggleInterest(value)}
                            className={`group relative text-left p-4 rounded-lg border-2 transition-all duration-300 ${
                              selected
                                ? "border-accent bg-accent/5 shadow-[0_0_0_4px_hsl(42_67%_67%_/_0.12)]"
                                : "border-border bg-background hover:border-accent/50 hover:-translate-y-0.5"
                            }`}
                          >
                            <div className="flex items-start justify-between">
                              <div className={`inline-flex items-center justify-center w-9 h-9 rounded-md transition-colors ${
                                selected ? "bg-accent text-accent-foreground" : "bg-muted text-foreground group-hover:bg-accent/20"
                              }`}>
                                <Icon className="w-4 h-4" />
                              </div>
                              {selected && (
                                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-accent text-accent-foreground">
                                  <Check className="w-3 h-3" strokeWidth={3} />
                                </span>
                              )}
                            </div>
                            <div className="mt-3 font-display font-semibold text-sm text-foreground leading-snug">
                              {value}
                            </div>
                            <div className="mt-1 text-[11px] text-muted-foreground leading-snug">
                              {description}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    {errors.interests && <p className="text-xs text-destructive">{errors.interests}</p>}
                  </div>

                  {submitError && (
                    <div className="text-sm text-destructive bg-destructive/10 border border-destructive/30 rounded-md px-3 py-2">
                      {submitError}
                    </div>
                  )}

                  <div className="pt-2">
                    <div className="mb-4 relative overflow-hidden rounded-lg border-2 border-accent/50 bg-gradient-to-r from-accent/10 via-accent/5 to-accent/10 px-4 py-3 shadow-[0_0_24px_-4px_hsl(42_67%_67%_/_0.35)]">
                      <div className="flex items-center justify-center gap-3 text-center">
                        <span className="relative flex h-3 w-3 shrink-0">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-accent" />
                        </span>
                        <p className="text-sm md:text-base font-semibold tracking-wide text-foreground">
                          Only{" "}
                          <span className="font-display font-bold text-xl md:text-2xl text-accent tabular-nums">
                            {seatsRemaining}
                          </span>{" "}
                          seats remaining
                        </p>
                      </div>
                    </div>
                    <Button
                      type="submit"
                      disabled={submitting}
                      size="lg"
                      className="w-full h-12 text-sm font-semibold uppercase tracking-[0.2em] bg-gradient-to-r from-[hsl(42,50%,52%)] via-[hsl(42,60%,62%)] to-[hsl(42,50%,52%)] text-black border border-[hsl(42,50%,75%)]/30 rounded-xl shadow-[0_6px_24px_-6px_rgba(231,201,111,0.4),0_2px_6px_-1px_rgba(0,0,0,0.3),inset_0_1px_1px_rgba(255,255,255,0.2)] hover:shadow-[0_10px_32px_-6px_rgba(231,201,111,0.55),0_4px_12px_-2px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.3)] hover:scale-[1.02] hover:-translate-y-px hover:brightness-105 active:scale-[0.98] active:translate-y-0 active:brightness-95 active:shadow-[0_4px_16px_-4px_rgba(231,201,111,0.3),0_2px_6px_-1px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(255,255,255,0.15)] transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:ring-2 focus-visible:ring-[hsl(42,60%,62%)] focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(0,0%,5%)]"
                    >
                      {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Claim My Seat"}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            <div className="mt-10 md:mt-14 flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-2 border border-accent/40 bg-accent/10 text-accent px-4 py-1.5 rounded-full text-[11px] md:text-xs font-semibold tracking-[0.2em] uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                Free Introductory Session
              </div>
              <h1 className="mt-4 font-display font-bold text-2xl md:text-5xl leading-[1.1] tracking-tight max-w-3xl">
                <span className="block text-white">Launch Your Career in</span>
                <span className="block italic font-extrabold text-accent mt-1">Real Estate</span>
              </h1>
              <p className="mt-4 text-sm md:text-lg text-white/60 max-w-2xl font-light">
                An exclusive private webinar by Pro Realtors Academy — TVEC-approved, taught by industry leaders.
              </p>
            </div>
          </div>
        </main>
      </div>

      <MinimalFooter />
    </div>
  );
}

function InfoItem({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-accent/15 border border-accent/30">
        {icon}
      </span>
      <span className="text-sm font-medium text-white/90">{text}</span>
    </div>
  );
}

function Divider() {
  return <span className="hidden md:inline-block w-px h-5 bg-white/15" />;
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  error,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  error?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{label}</Label>
      <Input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="h-11" />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
