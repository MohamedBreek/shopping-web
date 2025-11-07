"use client";

import React, { useCallback, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";
import { formatPrice } from "../lib/price";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";

function ProductCardInner({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { lang, t } = useLanguage();
  const [isPending, startTransition] = useTransition();

  const handleAdd = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    startTransition(() => {
      const localizedName = typeof product.name === 'object' ? product.name[lang] : (product as any).name;
      addItem(product, 1, undefined, localizedName);
    });

    try {
      const cart = document.getElementById("cart-button");
      const src = product.image;
      if (cart && src) {
        const start = (e.currentTarget as HTMLElement).getBoundingClientRect();
        const cartRect = cart.getBoundingClientRect();

        const fly = document.createElement("img");
        fly.src = src;
        fly.style.position = "fixed";
        fly.style.left = `${start.left + start.width / 2 - 20}px`;
        fly.style.top = `${start.top + start.height / 2 - 20}px`;
        fly.style.width = "40px";
        fly.style.height = "40px";
        fly.style.borderRadius = "6px";
        fly.style.transition = "transform 600ms cubic-bezier(.2,.8,.2,1), opacity 600ms";
        fly.style.zIndex = "9999";
        document.body.appendChild(fly);

        requestAnimationFrame(() => {
          const dx = cartRect.left + cartRect.width / 2 - (start.left + start.width / 2);
          const dy = cartRect.top + cartRect.height / 2 - (start.top + start.height / 2);
          fly.style.transform = `translate(${dx}px, ${dy}px) scale(0.2)`;
          fly.style.opacity = "0.2";
        });

        fly.addEventListener("transitionend", () => fly.remove());
      }
    } catch (err) {
      // ignore animation errors
    }
  }, [addItem, product, lang]);

  const displayName = typeof product.name === 'object' ? product.name[lang] ?? product.name.ar : (product as any).name;
  const displayDescription = typeof product.description === 'object' ? product.description[lang] ?? product.description.ar : (product as any).description;

  return (
    <Link href={`/products/${product.id}`} prefetch className="group card relative flex flex-col overflow-hidden transition-transform hover:-translate-y-1 no-underline">
      <div className="relative h-56 w-full" style={{ background: 'linear-gradient(135deg, rgba(15,118,110,0.06), rgba(255,107,107,0.04))' }}>
        <Image src={product.image} alt={displayName} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="text-md font-semibold text-zinc-900">{displayName}</h3>
        <p className="text-sm muted">{displayDescription}</p>
        <div className="mt-auto flex items-center justify-between">
          <div className="text-lg price">{formatPrice(product.price)}</div>
          <button
            onClick={handleAdd}
            className="btn-primary"
            aria-label={`${t('product.addToCart')} ${displayName}`}
            disabled={isPending}
          >
            {isPending ? t('product.adding') : t('product.add')}
          </button>
        </div>
      </div>
    </Link>
  );
}

// memoize to avoid unnecessary re-renders when parent updates
export default React.memo(ProductCardInner);
