"use client";

import React, { useState, useTransition } from "react";
import Image from "next/image";
import type { Product } from "../data/products";
import { formatPrice } from "../lib/price";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";

export default function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [isPending, startTransition] = useTransition();
  const { lang, t } = useLanguage();
  const availableSizes = product.sizes ?? ['S','M','L','XL'];
  const [size, setSize] = useState<string>(() => (availableSizes.includes('M') ? 'M' : availableSizes[0]));

  return (
    <div className="mx-auto max-w-4xl p-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="relative h-96 w-full overflow-hidden rounded-lg" style={{ background: 'linear-gradient(90deg, rgba(79,70,229,0.06), rgba(244,63,94,0.04))' }}>
          <Image src={product.image} alt={typeof product.name === 'object' ? product.name[lang] ?? product.name.ar : (product as any).name} fill className="object-cover" />
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-2xl font-semibold text-zinc-900">{typeof product.name === 'object' ? product.name[lang] ?? product.name.ar : (product as any).name}</h1>
          <p className="muted">{typeof product.description === 'object' ? product.description[lang] ?? product.description.ar : (product as any).description}</p>
          <div className="mt-4 flex flex-col gap-4">
            <div>
              <label className="block text-sm muted">{t('product.size')}</label>
              <div className="mt-2 flex gap-2">
                {availableSizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className="rounded-md px-3 py-1"
                    style={{
                      background: size === s ? 'var(--brand-600)' : 'transparent',
                      color: size === s ? 'white' : undefined,
                      border: size === s ? 'none' : '1px solid rgba(0,0,0,0.06)'
                    }}
                    aria-pressed={size === s}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-2xl price">{formatPrice(product.price)}</div>
              <button
                onClick={() => startTransition(() => addItem(product, 1, size, typeof product.name === 'object' ? product.name[lang] ?? product.name.ar : (product as any).name))}
                className="btn-primary"
                disabled={isPending}
              >
                {isPending ? t('product.adding') : t('product.addToCart')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
