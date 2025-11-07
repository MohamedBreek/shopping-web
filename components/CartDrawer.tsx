"use client";

import React from "react";
import Image from "next/image";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { formatPrice } from "../lib/price";
import { useRouter } from "next/navigation";

export default function CartDrawer() {
  const { items, setOpen, open, removeItem, updateQty, total, clear } = useCart();
  const { t } = useLanguage();

  async function checkout() {
    // redirect to unified checkout page where user can pick payment method
    router.push("/checkout");
  }

  const router = useRouter();

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-50 flex ${open ? "pointer-events-auto" : "pointer-events-none"}`}
    >
      <div
        onClick={() => setOpen(false)}
        className={`absolute inset-0 bg-black/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
      />
      <aside className={`ml-auto w-full max-w-md p-6 transition-transform ${open ? "translate-x-0" : "translate-x-full"}`} style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.98), rgba(250,250,250,0.94))', boxShadow: '0 20px 40px rgba(2,6,23,0.12)', borderRadius: 12 }}>
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-zinc-900">{t('cart.title')}</h3>
          <button onClick={() => setOpen(false)} className="text-sm muted">{t('cart.close')}</button>
        </div>

        <div className="mt-4 flex flex-col gap-4">
          {items.length === 0 && <div className="text-sm muted">{t('cart.empty')}</div>}

          {items.map((it) => (
            <div key={it.id} className="flex items-center gap-3">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md" style={{ background: 'linear-gradient(90deg, rgba(79,70,229,0.06), rgba(244,63,94,0.04))' }}>
                {it.image && <Image src={it.image} alt={it.name} fill className="object-cover" />}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-zinc-900">{it.name}</div>
                    {it.variant && <div className="text-xs muted">{t('product.size')}: {it.variant}</div>}
                  </div>
                  <div className="text-sm font-semibold">{formatPrice(it.price * it.quantity)}</div>
                </div>
                <div className="mt-1 flex items-center gap-2 text-sm muted">
                  <button
                    onClick={() => updateQty(it.id, Math.max(1, it.quantity - 1))}
                    className="rounded border px-2"
                    aria-label={`${t('cart.decreaseQty')} ${it.name}`}
                  >
                    -
                  </button>
                  <div>{it.quantity}</div>
                  <button onClick={() => updateQty(it.id, it.quantity + 1)} className="rounded border px-2" aria-label={`${t('cart.increaseQty')} ${it.name}`}>+</button>
                  <button onClick={() => removeItem(it.id)} className="ml-4" style={{ color: 'var(--accent-500)' }}>{t('cart.remove')}</button>
                </div>
              </div>
            </div>
          ))}
        </div>

            <div className="mt-6 border-t pt-4">
          <div className="flex items-center justify-between">
            <div className="text-sm muted">{t('cart.subtotal')}</div>
            <div className="text-lg font-semibold text-zinc-900">{formatPrice(total())}</div>
          </div>

          <div className="mt-4 flex gap-2">
            <button onClick={checkout} disabled={items.length === 0} className="flex-1 btn-primary" aria-disabled={items.length === 0}>
              {t('cart.checkout')}
            </button>
            <button onClick={clear} className="btn-outline">{t('cart.clear')}</button>
          </div>
        </div>
      </aside>
    </div>
  );
}
