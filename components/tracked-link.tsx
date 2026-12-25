"use client";

import type { AnchorHTMLAttributes } from "react";
import { track } from "@/lib/analytics";

type TrackedLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  event: Parameters<typeof track>[0];
  location: string;
};

/** Anchor that reports one analytics event, so sections can stay server components. */
export function TrackedLink({ event, location, children, ...anchor }: TrackedLinkProps) {
  return (
    <a {...anchor} onClick={() => track(event, { cta_location: location })}>
      {children}
    </a>
  );
}
