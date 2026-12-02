"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/Icon";

export interface IndexItem {
  href: string;
  name: string;
  place: string;
  kind: string;
  image: string;
}

/**
 * Editorial index: rows on the right, one large preview on the left that follows
 * hover and keyboard focus. On small screens each row carries its own thumbnail.
 */
export default function IndexList({ items }: { items: IndexItem[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-[calc(var(--nav-h)+2rem)] aspect-[4/5] overflow-hidden bg-ink-2">
          {items.map((item, i) => (
            <Image
              key={item.href}
              src={item.image}
              alt=""
              fill
              sizes="40vw"
              loading="lazy"
              className={`object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-out)] ${
                i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
              }`}
            />
          ))}
        </div>
      </div>

      <ul className="border-t border-line lg:col-span-7" data-reveal-group>
        {items.map((item, i) => (
          <li key={item.href} className="border-b border-line">
            <Link
              href={item.href}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group flex items-center gap-5 py-6 md:py-8"
            >
              <span className="relative aspect-square w-20 shrink-0 overflow-hidden bg-ink-2 lg:hidden">
                <Image src={item.image} alt="" fill sizes="80px" loading="lazy" className="object-cover" />
              </span>
              <span className="min-w-0 flex-1">
                <span
                  className={`block font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.6rem)] leading-[1.1] tracking-[-0.015em] transition-colors duration-300 ${
                    i === active ? "lg:text-bone" : "lg:text-bone/55"
                  } group-hover:text-bone`}
                >
                  {item.name}
                </span>
                <span className="mt-2 block text-sm text-mist">
                  {item.kind} <span aria-hidden="true">/</span> {item.place}
                </span>
              </span>
              <Icon
                name="arrowRight"
                size={24}
                className={`shrink-0 transition-[transform,color] duration-300 ease-[var(--ease-out)] group-hover:translate-x-1 group-hover:text-clay ${
                  i === active ? "lg:text-clay" : "text-mist"
                }`}
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
