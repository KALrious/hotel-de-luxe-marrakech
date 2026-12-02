import Link from "next/link";
import { Icon } from "@/components/Icon";

interface Venue {
  href: string;
  name: string;
  kind: string;
}

/** "Inside the hotel" list: links a hotel page to its tables, spa and ftour. */
export default function HotelVenues({ hotel, venues }: { hotel: string; venues: Venue[] }) {
  if (venues.length === 0) return null;
  return (
    <div className="mt-16 max-w-[68ch] border-t border-line pt-10">
      <h2 className="font-display text-3xl">À découvrir au {hotel}</h2>
      <ul className="mt-6 border-t border-line">
        {venues.map((v) => (
          <li key={v.href} className="border-b border-line">
            <Link href={v.href} className="group flex items-center justify-between gap-6 py-5">
              <span>
                <span className="block text-bone">{v.name}</span>
                <span className="mt-1 block text-sm text-mist">{v.kind}</span>
              </span>
              <Icon
                name="arrowRight"
                size={20}
                className="shrink-0 text-mist transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-clay"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
