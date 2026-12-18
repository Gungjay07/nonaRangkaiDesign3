"use client";

import { useSyncExternalStore } from "react";

/*
  Wishlist lives in the visitor's own browser (localStorage). It is a personal convenience, not
  shared data, so no account is needed. Every read and write is guarded: storage can be blocked.
*/
const KEY = "nona-rangkai:wishlist";
const EVENT = "nona-rangkai:wishlist-change";
const EMPTY: string[] = [];
let cache: { raw: string | null; value: string[] } = { raw: null, value: EMPTY };

function read(): string[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw === cache.raw) return cache.value;
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    const value = Array.isArray(parsed) ? parsed.filter((s): s is string => typeof s === "string") : EMPTY;
    cache = { raw, value };
    return value;
  } catch {
    return cache.value;
  }
}

function write(next: string[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage blocked (private mode, disabled site data): keep the in-memory copy for this visit.
    cache = { raw: null, value: next };
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function useWishlist() {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY);
  return {
    items,
    has: (slug: string) => items.includes(slug),
    toggle: (slug: string) => write(items.includes(slug) ? items.filter((s) => s !== slug) : [...items, slug]),
    remove: (slug: string) => write(items.filter((s) => s !== slug)),
    clear: () => write([]),
  };
}
