"use client";

import { lazy, Suspense, useSyncExternalStore, type ReactNode } from "react";
import type { LiveContent } from "@/content/types";

/*
 * Public site: renders the content as it was at build time – no Tina code is downloaded.
 * Inside the admin preview (the site runs in an iframe there): loads Tina on demand,
 * so every keystroke in the admin shows up live and click-to-edit works.
 */

const LiveTina = lazy(() => import("./live-tina"));

const subscribe = () => () => {};
const inAdminPreview = () => window.self !== window.top;
const onServer = () => false;

export function Live<T>({ content, children }: { content: LiveContent<T>; children: (data: T) => ReactNode }) {
  const preview = useSyncExternalStore(subscribe, inAdminPreview, onServer);
  if (!preview) return children(content.data);

  return (
    <Suspense fallback={children(content.data)}>
      <LiveTina content={content as LiveContent<unknown>} render={children as (data: unknown) => ReactNode} />
    </Suspense>
  );
}
