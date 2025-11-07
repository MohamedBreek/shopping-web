"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";

export default function OrderSuccessClient({ orderId }: { orderId?: string | null }) {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-4xl p-6 text-center">
      <h1 className="text-2xl font-semibold">{t('orderSuccess.thankYou')}</h1>
      <p className="muted mt-2">{orderId ? `${t('orderSuccess.received')} #${orderId}` : t('orderSuccess.received')} </p>
      <div className="mt-6">
        <a href="/" className="btn-outline">{t('orderSuccess.continueShopping')}</a>
      </div>
    </div>
  );
}
