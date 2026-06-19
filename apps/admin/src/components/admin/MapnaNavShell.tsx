"use client";

import type { ReactNode } from "react";

import { MapnaNavRailProvider, useMapnaNavRail } from "./MapnaNavRailContext";

type MapnaNavShellProps = {
  children: ReactNode;
};

function MapnaNavShellInner({ children }: MapnaNavShellProps) {
  const { hydrated, rail } = useMapnaNavRail();
  const iconRail = hydrated && rail;

  return (
    <div className={`mapna-nav${iconRail ? " mapna-nav--rail" : ""}`}>{children}</div>
  );
}

export function MapnaNavShell({ children }: MapnaNavShellProps) {
  return (
    <MapnaNavRailProvider>
      <MapnaNavShellInner>{children}</MapnaNavShellInner>
    </MapnaNavRailProvider>
  );
}

export default MapnaNavShell;
