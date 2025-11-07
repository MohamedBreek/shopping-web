"use client";

import React, { useEffect, useRef, useState } from "react";

type PayPalButtonsProps = {
  total: number;
  items: any[];
  onSuccess: (orderId: string, details: any) => void;
  onError?: (err: any) => void;
};

export default function PayPalButtons({ total, items, onSuccess, onError }: PayPalButtonsProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // load PayPal SDK dynamically
    const existing = document.getElementById("paypal-sdk");
    if (existing) {
      setLoaded(true);
      // @ts-ignore
      if ((window as any).paypal && ref.current) renderButtons();
      return;
    }

    const script = document.createElement("script");
    script.id = "paypal-sdk";
    const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "";
    script.src = `https://www.paypal.com/sdk/js?client-id=${clientId}&currency=USD`;
    script.async = true;
    script.onload = () => {
      setLoaded(true);
      if ((window as any).paypal && ref.current) renderButtons();
    };
    script.onerror = (e) => {
      setLoaded(false);
      onError?.(e);
    };
    document.body.appendChild(script);

    function renderButtons() {
      try {
        // @ts-ignore
        (window as any).paypal.Buttons({
          createOrder: function(_data: any, actions: any) {
            return actions.order.create({
              purchase_units: [{ amount: { value: total.toFixed(2) } }]
            });
          },
          onApprove: async function(_data: any, actions: any) {
            const details = await actions.order.capture();
            onSuccess(details.id || "", details);
          },
          onError: function(err: any) {
            onError?.(err);
          }
        }).render(ref.current);
      } catch (e) {
        onError?.(e);
      }
    }

    return () => {
      // no cleanup for paypal buttons as they attach to DOM node and will be removed
    };
  }, []);

  return <div ref={ref} />;
}
