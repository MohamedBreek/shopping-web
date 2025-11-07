"use client";

import React from "react";
import Link from "next/link";
import Header from "../components/Header";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import dynamic from "next/dynamic";
import { useLanguage } from "../context/LanguageContext";

// Dynamically load the cart drawer on the client to reduce initial JS bundle
const CartDrawer = dynamic(() => import("../components/CartDrawer"), { ssr: false });

export default function Home() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <Header />

      {/* Hero */}
      <section className="mx-auto max-w-6xl p-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 items-center">
          <div>
            <h2 className="text-4xl font-extrabold" style={{ color: 'var(--brand-900)' }}>{t('hero.title')}</h2>
            <p className="mt-3 text-lg muted">{t('hero.subtitle')}</p>
            <div className="mt-6 flex gap-3">
              <Link href="#shop" className="btn-primary">{t('hero.shopCollection')}</Link>
              <Link href="#newsletter" className="btn-outline">{t('hero.joinNewsletter')}</Link>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="card overflow-hidden p-6">
              <img src="/products/prod-4.svg" alt={t('hero.title')} className="w-full h-64 object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl p-6">
        <h3 className="text-2xl font-semibold" style={{ color: 'var(--brand-900)' }}>{t('category.title') ?? t('main.bestSellers') /* fallback */}</h3>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Link href="#" className="card p-4 flex flex-col items-center justify-center text-center">
            <img src="/products/prod-1.svg" alt={t('category.tees')} className="h-24 w-24 object-contain" />
            <div className="mt-3 font-medium">{t('category.tees')}</div>
          </Link>
          <Link href="#" className="card p-4 flex flex-col items-center justify-center text-center">
            <img src="/products/prod-2.svg" alt={t('category.hoodies')} className="h-24 w-24 object-contain" />
            <div className="mt-3 font-medium">{t('category.hoodies')}</div>
          </Link>
          <Link href="#" className="card p-4 flex flex-col items-center justify-center text-center">
            <img src="/products/prod-5.svg" alt={t('category.jackets')} className="h-24 w-24 object-contain" />
            <div className="mt-3 font-medium">{t('category.jackets')}</div>
          </Link>
          <Link href="#" className="card p-4 flex flex-col items-center justify-center text-center">
            <img src="/products/prod-6.svg" alt={t('category.shoes')} className="h-24 w-24 object-contain" />
            <div className="mt-3 font-medium">{t('category.shoes')}</div>
          </Link>
        </div>
      </section>

      {/* Featured / Best sellers */}
      <main id="shop" className="mx-auto max-w-6xl p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold">{t('main.bestSellers')}</h1>
          <p className="text-sm muted">{t('main.popularPicks')}</p>
        </div>

        <section className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </section>
      </main>

      {/* Newsletter CTA */}
      <section id="newsletter" className="mx-auto max-w-6xl p-6">
        <div className="card p-6 flex flex-col items-center text-center">
          <h3 className="text-2xl font-semibold">{t('newsletter.title')}</h3>
          <p className="muted mt-2">{t('newsletter.subtitle')}</p>
          <form onSubmit={(e) => { e.preventDefault(); alert(t('newsletter.thanks')); }} className="mt-4 flex w-full max-w-md">
            <input aria-label={t('newsletter.emailPlaceholder')} placeholder={t('newsletter.emailPlaceholder')} className="flex-1 rounded-l-md border border-r-0 px-4 py-2" />
            <button className="rounded-r-md btn-primary">{t('newsletter.subscribe')}</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto max-w-6xl p-6 mt-8">
        <div className="flex flex-col items-center gap-4">
          <div className="text-sm muted">© {new Date().getFullYear()} {t('brand')} — {t('footer.tagline')}</div>
          <div className="flex gap-4 text-sm muted">
            <Link href="#">{t('footer.about')}</Link>
            <Link href="#">{t('footer.contact')}</Link>
            <Link href="#">{t('footer.terms')}</Link>
          </div>
        </div>
      </footer>

      <CartDrawer />
    </div>
  );
}
