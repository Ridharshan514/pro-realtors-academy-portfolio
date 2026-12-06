import { useState, useEffect, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  calculateCountdown,
  formatSriLankaWhatsApp,
  validateWebinarForm,
  type WebinarFormErrors,
} from "@/utils/webinarValidation";

interface UseWebinarRegistrationConfig {
  seatId: string;
  formType: string;
  source: string;
  initialSeats: number;
  targetDate: Date;
  whatsappGroupLink: string;
}

export function useWebinarRegistration({
  seatId,
  formType,
  source,
  initialSeats,
  targetDate,
  whatsappGroupLink,
}: UseWebinarRegistrationConfig) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [interests, setInterests] = useState<string[]>(["Learn real estate"]);
  const [errors, setErrors] = useState<WebinarFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [seatsRemaining, setSeatsRemaining] = useState<number>(initialSeats);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from("seats")
        .select("remaining")
        .eq("id", seatId)
        .maybeSingle();
      if (!cancelled && !error && data && typeof data.remaining === "number") {
        setSeatsRemaining(data.remaining);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [seatId]);

  const countdown = calculateCountdown(targetDate.getTime(), now);

  const toggleInterest = (tag: string) => {
    setInterests((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    setSubmitError("");

    const validationErrors = validateWebinarForm({
      firstName,
      lastName,
      email,
      whatsapp,
    });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const payload = {
        formType,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        whatsapp: formatSriLankaWhatsApp(whatsapp),
        interests: Array.isArray(interests) ? interests : [],
        source,
      };
      const { data, error } = await supabase.functions.invoke("submit-registration", {
        body: payload,
      });
      if (error || !data?.ok) {
        throw new Error("Request failed");
      }

      const { data: newCount, error: rpcErr } = await supabase.rpc("decrement_seats", {
        seat_id: seatId,
      });
      if (!rpcErr && typeof newCount === "number") {
        setSeatsRemaining(newCount);
      } else {
        setSeatsRemaining((s) => Math.max(0, s - 1));
      }

      if (whatsappGroupLink && /^https:\/\//i.test(whatsappGroupLink)) {
        window.location.href = whatsappGroupLink;
      } else {
        setSubmitting(false);
        window.alert(
          "Portfolio Demo: Registration validated and seat count updated locally. Production redirects to the webinar WhatsApp group."
        );
      }
    } catch (err) {
      console.error("Submit error", err);
      setSubmitError("Something went wrong. Please try again or contact us directly.");
      setSubmitting(false);
    }
  };

  return {
    firstName,
    setFirstName,
    lastName,
    setLastName,
    email,
    setEmail,
    whatsapp,
    setWhatsapp,
    interests,
    toggleInterest,
    errors,
    submitting,
    submitError,
    seatsRemaining,
    countdown,
    handleSubmit,
  };
}
