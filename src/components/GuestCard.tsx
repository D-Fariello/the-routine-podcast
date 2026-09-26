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
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ivory-50 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-20px_rgba(33,28,22,0.2)]">
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${guest.name}, Instagram`}
          className="relative block aspect-[4/5] overflow-hidden bg-ivory-100"
        >
          {guest.photo ? (
            <Image
              src={guest.photo}
              alt={guest.name}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_35%,rgba(225,6,0,0.18),transparent_70%)]">
              <span className="font-display text-5xl uppercase tracking-wide text-black/15">
                {getInitials(guest.name)}
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-black/10 transition-colors duration-400 group-hover:bg-black/55" />

          <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red text-white shadow-lg shadow-red/40 transition-transform duration-300 group-hover:scale-105">
              <Instagram className="h-6 w-6" />
            </span>
          </span>
        </a>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-lg uppercase leading-snug tracking-wide text-grey-950">{guest.name}</h3>
          <p className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-red">{guest.role}</p>
          <p className="text-clamp-2 mt-2 text-sm leading-relaxed text-grey-600">{guest.bio}</p>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-fit items-center gap-1.5 rounded-full bg-red px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition-all duration-300 hover:bg-red-dim"
          >
            <Instagram className="h-3.5 w-3.5" />
            Voir Instagram
          </a>
        </div>
      </article>
    </Reveal>
  );
}
