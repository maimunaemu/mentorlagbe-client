"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

function getYear() {
  return new Date().getFullYear();
}

function getServerYear() {
  return null;
}

export function CurrentYear() {
  const year = useSyncExternalStore(subscribe, getYear, getServerYear);
  return year;
}
