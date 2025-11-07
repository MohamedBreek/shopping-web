import React from "react";
import OrderSuccessClient from "../../components/OrderSuccessClient";

export default function OrderSuccess({ searchParams }: { searchParams: { orderId?: string } }) {
  const id = searchParams?.orderId;

  return <OrderSuccessClient orderId={id} />;
}
