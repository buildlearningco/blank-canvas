import type { ReactNode } from "react";

import { sources } from "@/content/site";

/** The cap's lid seen from above: a rounded box with its off-centre finger ring. */
export function Mark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size * 1.49} height={size} viewBox="0 0 50.3 33.7" aria-hidden="true">
      <rect width="50.3" height="33.7" rx="6" fill="var(--violet)" />
      <circle cx="16.6" cy="18.7" r="7.4" fill="none" stroke="#fff" strokeWidth="3.4" />
    </svg>
  );
}

/** Where something stands. The shape changes as well as the words, so it never relies on colour. */
export function Status({
  state,
  children,
}: {
  state: "now" | "building" | "planned";
  children: ReactNode;
}) {
  return (
    <span className="status" data-state={state}>
      <i aria-hidden="true" />
      {children}
    </span>
  );
}

export function Source({ id, children }: { id: string; children: ReactNode }) {
  const source = sources.find((item) => item.id === id);
  if (!source) throw new Error(`Unknown source: ${id}`);
  return (
    <a className="source" href={source.href} title={source.text} rel="noreferrer" target="_blank">
      {children}
    </a>
  );
}
