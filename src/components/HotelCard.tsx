import Link from "next/link";
import Image from "next/image";
import { HotelData } from "@/lib/markdown";
import { Icon } from "@/components/Icon";

export function Stars({ count, size = 12 }: { count: number; size?: number }) {
  if (!count) return null;
  return (
    <span className="inline-flex items-center gap-0.5 text-clay" role="img" aria-label={`${count} étoiles`}>
      {Array.from({ length: count }).map((_, i) => (
        <Icon key={i} name="star" size={size} />
      ))}
    </span>
  );
}

export default function HotelCard({
  hotel,
  sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw",
  aspect = "aspect-[4/5]",
}: {
  hotel: HotelData;
  sizes?: string;
  aspect?: string;
}) {
  const isRonsard = hotel.slug === "palais-ronsard";

  return (
    <article className="group relative">
      <div className={`relative ${aspect} overflow-hidden bg-ink-2`}>
        {hotel.image && (
          <Image
            src={hotel.image}
            alt={`${hotel.title}, ${hotel.location}`}
            fill
            sizes={sizes}
            loading="lazy"
            className="img-zoom object-cover"
          />
        )}
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-display text-[1.6rem] leading-[1.12] tracking-[-0.01em]">
            <Link
              href={`/hotels/${hotel.slug}`}
              className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-clay"
            >
              {hotel.title}
            </Link>
          </h3>
          <p className="mt-2 flex items-center gap-2 text-sm text-mist">
            <Icon name="mapPoint" size={16} className="shrink-0" />
            <span className="truncate">{hotel.location}</span>
          </p>
          {isRonsard && <p className="mt-2 text-sm text-clay">Membre Relais & Châteaux</p>}
        </div>
        <span className="mt-2 shrink-0">
          <Stars count={hotel.stars} />
        </span>
      </div>
    </article>
  );
}
