"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { QuoteButton } from './QuoteModal';

const links = [
  { name: 'Home', href: '/' },
  { name: 'Servizi', href: '/servizi' },
  { name: 'Sale', href: '/sale' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Chi siamo', href: '/chi-siamo' },
  { name: 'Contatti', href: '/#contatti' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href) => href === pathname;

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-black/5 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6">
        <Link href="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <span className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-gold sm:h-12 sm:w-12">
            <Image src="/images/logo.jpg" alt="Logo Adori Events" fill sizes="48px" className="object-cover" priority />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-xl font-semibold text-ink sm:text-2xl">Adori Events</span>
            <span className="hidden text-xs font-medium text-slate-600 sm:block">Organizziamo i tuoi sogni</span>
          </span>
        </Link>

        <nav aria-label="Principale" className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              aria-current={isActive(link.href) ? 'page' : undefined}
              className={`text-sm font-medium transition-colors hover:text-gold-deep ${
                isActive(link.href) ? 'text-gold-deep' : 'text-ink'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <QuoteButton className="inline-flex min-h-[44px] items-center rounded-full bg-ink px-6 text-sm font-semibold text-white transition hover:bg-ink-soft">
            Preventivo
          </QuoteButton>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-label={isOpen ? 'Chiudi il menu' : 'Apri il menu'}
          aria-expanded={isOpen}
          className="flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-black/5 md:hidden"
        >
          {isOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-black/5 bg-cream md:hidden">
          <nav aria-label="Menu mobile" className="flex flex-col px-4 py-3">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`rounded-xl px-3 py-3 text-base font-medium hover:bg-black/5 ${
                  isActive(link.href) ? 'text-gold-deep' : 'text-ink'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <QuoteButton
              onClick={() => setIsOpen(false)}
              className="mt-2 flex min-h-[48px] items-center justify-center rounded-full bg-ink px-6 font-semibold text-white"
            >
              Preventivo gratuito
            </QuoteButton>
          </nav>
        </div>
      )}
    </header>
  );
}
