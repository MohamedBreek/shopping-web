import React from "react";
import { products } from "../../../data/products";
import ProductDetailClient from "../../../components/ProductDetailClient";

export default async function ProductPage({ params }: { params: { id: string } } | { params: Promise<{ id: string }> }) {
  // In the app router params can be a promise; await to support both sync and async cases.
  const resolvedParams = (await (params as any)) as { id: string };
  const prod = products.find((p) => p.id === resolvedParams.id);
  if (!prod) return <div className="p-6">Product not found</div>;

  return <ProductDetailClient product={prod} />;
}
