'use client';

import Image from 'next/image';
import { Instagram } from 'lucide-react';
import { Reveal } from './Reveal';
import type { Guest } from '@/lib/guests';

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function GuestCard({ guest, delay = 0 }: { guest: Guest; delay?: number }) {
  const instagramUrl = `https://www.instagram.com/${guest.handle}`;

  return (
    <Reveal delay={delay} y={32} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-md border border-line bg-paper transition-all duration-500 hover:-translate-y-1.5 hover:border-ruby">
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${guest.name}, Instagram`}
          className="relative block aspect-[4/5] overflow-hidden bg-line"
        >
          {guest.photo ? (
            <Image
              src={guest.photo}
              alt={guest.name}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-6xl uppercase tracking-wide text-paper">{getInitials(guest.name)}</span>
            </div>
          )}

          <span className="absolute inset-0 flex items-center justify-center bg-ink/0 opacity-0 transition-all duration-300 group-hover:bg-ink/35 group-hover:opacity-100">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ruby text-paper shadow-lg">
              <Instagram className="h-6 w-6" />
            </span>
          </span>
          {/* Ruby accent strip */}
          <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-ruby transition-transform duration-500 group-hover:scale-x-100" />
        </a>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-xl uppercase leading-snug tracking-wide text-ink">{guest.name}</h3>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-ruby">{guest.role}</p>
          <p className="text-clamp-2 mt-3 text-sm leading-relaxed text-muted">{guest.bio}</p>

          <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm mt-5 w-fit">
            <Instagram className="h-3.5 w-3.5" />
            Voir Instagram
          </a>
        </div>
      </article>
    </Reveal>
  );
}
