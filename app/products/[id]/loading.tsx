import React from "react";

export default function LoadingProduct() {
  return (
    <div className="mx-auto max-w-4xl p-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="h-96 w-full animate-pulse rounded-lg bg-zinc-100" />
        <div className="flex flex-col gap-4">
          <div className="h-8 w-3/4 animate-pulse rounded bg-zinc-100" />
          <div className="h-4 w-full animate-pulse rounded bg-zinc-100" />
          <div className="mt-4 h-10 w-40 animate-pulse rounded bg-zinc-100" />
        </div>
      </div>
    </div>
  );
}
