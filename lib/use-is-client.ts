"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

/**
 * Returns false during server rendering and the first hydration render, then
 * true on the client. Use it to gate values that only exist in the browser
 * (theme, localStorage) without triggering a hydration mismatch.
 */
export function useIsClient() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
