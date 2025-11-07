"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";

export default function Header() {
  const { items, setOpen } = useCart();
  const count = items.reduce((s, i) => s + i.quantity, 0);
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="w-full border-b bg-opacity-40 backdrop-blur-sm" style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.6), rgba(255,255,255,0.3))' }}>
      <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <Link href="/" className="brand text-2xl">
          {t('brand')}
        </Link>

        <div className="flex items-center gap-4">
          <input
            aria-label={t('searchPlaceholder')}
            placeholder={t('searchPlaceholder')}
            className="hidden w-72 rounded-md border border-zinc-200 px-3 py-2 text-sm md:inline-block"
          />

          <div className="flex items-center gap-2">
            <button onClick={() => setLang('ar')} className={`px-2 py-1 rounded ${lang==='ar' ? 'bg-zinc-900 text-white' : 'bg-transparent'}`} aria-label={t('language.arabic')}>ع</button>
            <button onClick={() => setLang('he')} className={`px-2 py-1 rounded ${lang==='he' ? 'bg-zinc-900 text-white' : 'bg-transparent'}`} aria-label={t('language.hebrew')}>ע</button>
          </div>

          <button
            id="cart-button"
            aria-label="افتح السلة"
            onClick={() => setOpen(true)}
            className="btn-outline relative"
          >
            <span className="sr-only">{t('cart.title')}</span>
            <span className="pr-2">🛒</span>
            <span className="text-sm">{t('cart.title')}</span>
            {count > 0 && (
              <span className="ml-2 inline-flex h-5 w-5 items-center justify-center rounded-full text-xs text-white" style={{ background: 'var(--brand-600)' }}>
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
