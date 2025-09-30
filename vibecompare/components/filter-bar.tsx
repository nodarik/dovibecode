"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown } from "lucide-react";
import * as React from "react";

const options = [
  { key: "newest", label: "Newest" },
  { key: "oldest", label: "Oldest" },
  { key: "popularity", label: "Popularity" },
  { key: "price", label: "Price" },
];

export function FilterBar() {
  const router = useRouter();
  const params = useSearchParams();
  const current = params.get("sort") || "popularity";

  const onChange = (key: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set("sort", key);
    router.push(url.toString());
  };

  return (
    <div className="flex items-center gap-3">
      <div className="relative inline-flex">
        <select
          className="appearance-none rounded-md border bg-background px-3 py-2 pr-8 text-sm"
          value={current}
          onChange={(e) => onChange(e.target.value)}
        >
          {options.map((o) => (
            <option key={o.key} value={o.key}>{o.label}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-2 top-2.5 h-4 w-4 text-muted-foreground" />
      </div>
    </div>
  );
}

