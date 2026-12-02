"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { Icon } from "@/components/Icon";

const today = () => new Date().toISOString().slice(0, 10);

export default function BookingEngine({ className = "" }: { className?: string }) {
  const router = useRouter();
  const id = useId();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkIn && checkOut && checkOut <= checkIn) {
      setError("La date de départ doit suivre la date d'arrivée.");
      return;
    }
    setError("");
    setPending(true);
    const params = new URLSearchParams();
    if (checkIn) params.set("arrivee", checkIn);
    if (checkOut) params.set("depart", checkOut);
    params.set("voyageurs", guests);
    router.push(`/reservation?${params.toString()}`);
  };

  const label = "mb-2 block text-sm text-mist";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-describedby={error ? `${id}-err` : undefined}
      className={`grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] ${className}`}
    >
      <div className="bg-ink/90 p-4">
        <label htmlFor={`${id}-in`} className={label}>
          Arrivée
        </label>
        <input
          id={`${id}-in`}
          type="date"
          min={today()}
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="field !min-h-0 !border-0 !bg-transparent !p-0"
        />
      </div>
      <div className="bg-ink/90 p-4">
        <label htmlFor={`${id}-out`} className={label}>
          Départ
        </label>
        <input
          id={`${id}-out`}
          type="date"
          min={checkIn || today()}
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          aria-invalid={error ? true : undefined}
          className="field !min-h-0 !border-0 !bg-transparent !p-0"
        />
      </div>
      <div className="bg-ink/90 p-4 sm:col-span-2 lg:col-span-1">
        <label htmlFor={`${id}-g`} className={label}>
          Voyageurs
        </label>
        <select
          id={`${id}-g`}
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="field !min-h-0 !border-0 !bg-transparent !p-0"
        >
          <option value="1">1 adulte</option>
          <option value="2">2 adultes</option>
          <option value="3">2 adultes, 1 enfant</option>
          <option value="4">Famille, 4 personnes</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={pending}
        className="btn btn-primary !min-h-[64px] sm:col-span-2 lg:col-span-1 lg:px-8"
      >
        {pending ? "Recherche…" : "Voir les disponibilités"}
        <Icon name="arrowRight" size={18} className="btn-arrow" />
      </button>
      {error && (
        <p id={`${id}-err`} role="alert" className="bg-ink px-4 py-3 text-sm text-[oklch(0.78_0.13_30)] sm:col-span-2 lg:col-span-4">
          {error}
        </p>
      )}
    </form>
  );
}
