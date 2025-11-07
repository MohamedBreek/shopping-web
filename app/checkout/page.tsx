"use client";

import React, { useEffect, useRef, useState } from "react";
import { useCart } from "../../context/CartContext";
import ProductCard from "../../components/ProductCard";
import { useRouter } from "next/navigation";
import { formatPrice } from "../../lib/price";
import dynamic from "next/dynamic";
import { useLanguage } from "../../context/LanguageContext";

const PayPalButtons = dynamic(() => import("../../components/PayPalButtons"), { ssr: false });

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const router = useRouter();
  const { t } = useLanguage();
  const [method, setMethod] = useState<"stripe"|"paypal"|"cod">("stripe");
  const [loading, setLoading] = useState(false);
  const paypalRef = useRef<HTMLDivElement | null>(null);

  // PayPal will be rendered via the dynamically imported PayPalButtons component when method === 'paypal'

  async function handleStripe() {
    setLoading(true);
    try {
      const res = await fetch('/api/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items })
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(t('checkout.stripeFailed'));
      }
    } catch (e) {
      console.error(e);
      alert(t('checkout.stripeError'));
    } finally {
      setLoading(false);
    }
  }

  async function handleCOD() {
    setLoading(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, total: total(), payment_method: 'cod' })
      });
      const json = await res.json();
      clear();
      router.push(`/order-success?orderId=${json.id}`);
    } catch (e) {
      console.error(e);
      alert(t('checkout.orderFailed'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl p-6">
  <h1 className="text-2xl font-semibold" style={{ color: 'var(--brand-900)' }}>{t('checkout.title')}</h1>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <h2 className="text-lg font-medium">{t('checkout.yourItems')}</h2>
          <div className="mt-4 flex flex-col gap-3">
            {items.length === 0 && <div className="muted">{t('cart.empty')}</div>}
            {items.map((it) => (
              <div key={it.id} className="flex items-center gap-4 card p-3">
                <img src={it.image} alt={it.name} className="h-16 w-16 object-cover" />
                <div className="flex-1">
                  <div className="font-medium">{it.name}</div>
                  {it.variant && <div className="text-sm muted">{t('product.size')}: {it.variant}</div>}
                </div>
                  <div className="font-semibold">{formatPrice(it.price * it.quantity)}</div>
              </div>
            ))}
          </div>
        </div>

        <aside className="card p-4">
          <div className="flex items-center justify-between">
            <div className="muted">المجموع الفرعي</div>
            <div className="font-bold">{formatPrice(total())}</div>
          </div>

          <div className="mt-4">
            <label className="block font-medium">{t('checkout.paymentMethod')}</label>
            <div className="mt-2 flex flex-col gap-2">
              <label className="flex items-center gap-2">
                <input type="radio" name="method" checked={method==='stripe'} onChange={() => setMethod('stripe')} />
                <span className="ml-2">{t('checkout.stripe')}</span>
              </label>

              <label className="flex items-center gap-2">
                <input type="radio" name="method" checked={method==='paypal'} onChange={() => setMethod('paypal')} />
                <span className="ml-2">{t('checkout.paypal')}</span>
              </label>

              <label className="flex items-center gap-2">
                <input type="radio" name="method" checked={method==='cod'} onChange={() => setMethod('cod')} />
                <span className="ml-2">{t('checkout.cod')}</span>
              </label>
            </div>

            <div className="mt-4">
              {method === 'stripe' && (
                <button className="btn-primary w-full" onClick={handleStripe} disabled={loading || items.length===0}>{loading? t('checkout.processing'):t('checkout.payWithCard')}</button>
              )}

              {method === 'paypal' && (
                <div>
                  <PayPalButtons
                    total={total()}
                    items={items}
                    onSuccess={async (orderId, details) => {
                      setLoading(true);
                      try {
                        const res = await fetch('/api/orders', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ items, total: total(), payment_method: 'paypal', provider_response: details })
                        });
                        const json = await res.json();
                        clear();
                        router.push(`/order-success?orderId=${json.id}`);
                      } catch (e) {
                        console.error(e);
                        alert(t('checkout.orderRegistrationFailed'));
                      } finally {
                        setLoading(false);
                      }
                    }}
                    onError={(err) => {
                      console.error('PayPal error', err);
                      alert(t('checkout.paypalFailed'));
                    }}
                  />
                </div>
              )}

              {method === 'cod' && (
                <button className="btn-primary w-full" onClick={handleCOD} disabled={loading || items.length===0}>{loading? t('checkout.placing'):t('checkout.placing')}</button>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
