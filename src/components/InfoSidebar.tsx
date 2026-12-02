import Link from "next/link";
import { getRelAttributes } from "@/lib/seo";
import { Icon, type IconName } from "@/components/Icon";

interface InfoItem {
  icon: IconName;
  label: string;
  /** Internal link for the item, e.g. the hotel a table belongs to. */
  href?: string;
}

interface InfoSidebarProps {
  title: string;
  items: InfoItem[];
  bookingUrl: string;
  bookingLabel: string;
  showHelpCard?: boolean;
}

export default function InfoSidebar({ title, items, bookingUrl, bookingLabel, showHelpCard = true }: InfoSidebarProps) {
  return (
    <aside className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
      <div className="border border-line bg-ink-2 p-7 md:p-8">
        <h2 className="font-display text-2xl leading-tight">{title}</h2>
        <ul className="mt-6 space-y-4">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-bone/90">
              <Icon name={item.icon} size={20} className="mt-0.5 shrink-0 text-clay" />
              {item.href ? (
                <Link href={item.href} className="link-line hover:text-clay">
                  {item.label}
                </Link>
              ) : (
                <span>{item.label}</span>
              )}
            </li>
          ))}
        </ul>
        <a
          href={bookingUrl}
          target="_blank"
          rel={getRelAttributes(bookingUrl)}
          className="btn btn-primary mt-8 w-full"
        >
          {bookingLabel}
          <Icon name="arrowUpRight" size={18} className="btn-arrow" />
          <span className="sr-only">(nouvel onglet)</span>
        </a>
      </div>

      {showHelpCard && (
        <div className="mt-6 px-1">
          <p className="text-mist">
            Besoin d&apos;un conseil pour composer votre séjour ? Notre conciergerie vous répond.
          </p>
          <Link href="/contact" className="link-line mt-3 inline-flex items-center gap-2 text-bone">
            Contacter la conciergerie
            <Icon name="arrowRight" size={16} />
          </Link>
        </div>
      )}
    </aside>
  );
}
