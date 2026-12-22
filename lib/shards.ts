"use client";

import { useSyncExternalStore } from "react";

/** The hidden triangles: one per page, remembered in this browser. */
const KEY = "triangles";
const NONE: string[] = [];
let found: string[] | null = null;
let celebrate = false;
const listeners = new Set<() => void>();

function read() {
  if (found) return found;
  try {
    found = JSON.parse(localStorage.getItem(KEY) ?? "[]") as string[];
  } catch {
    found = [];
  }
  return found;
}

export function collect(id: string) {
  if (read().includes(id)) return;
  found = [...read(), id];
  celebrate = found.length === 4;
  try {
    localStorage.setItem(KEY, JSON.stringify(found));
  } catch {}
  listeners.forEach((l) => l());
}

/** True only in the visit where the last triangle was found. */
export const justFinished = () => celebrate;

export function useShards() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    read,
    () => NONE
  );
}
