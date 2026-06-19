"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { useNav } from "@payloadcms/ui";

const STORAGE_KEY = "mapna-nav-rail";
const DESKTOP_NAV_QUERY = "(min-width: 1025px)";

type MapnaNavRailContextValue = {
  hydrated: boolean;
  isDesktop: boolean;
  rail: boolean;
  setRail: (value: boolean) => void;
};

const MapnaNavRailContext = createContext<MapnaNavRailContextValue | null>(null);

/** Survives soft navigations so the sidebar does not flash expanded between pages. */
let cachedRail: boolean | null = null;

function readStoredRail(): boolean {
  if (typeof window === "undefined") return false;

  try {
    return localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function resolveRailPreference(): boolean {
  if (cachedRail !== null) return cachedRail;
  cachedRail = readStoredRail();
  return cachedRail;
}

export function MapnaNavRailProvider({ children }: { children: ReactNode }) {
  const { navOpen, setNavOpen } = useNav();
  /* Must match SSR (false) — restored in useLayoutEffect before paint. */
  const [rail, setRailState] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useLayoutEffect(() => {
    const desktop = window.matchMedia(DESKTOP_NAV_QUERY).matches;
    setIsDesktop(desktop);

    if (desktop) {
      setRailState(resolveRailPreference());
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_NAV_QUERY);
    const sync = () => setIsDesktop(media.matches);
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const setRail = useCallback(
    (value: boolean) => {
      if (!isDesktop) return;

      cachedRail = value;
      setRailState(value);
      setNavOpen(true);

      try {
        localStorage.setItem(STORAGE_KEY, String(value));
      } catch {
        /* ignore quota errors */
      }
    },
    [isDesktop, setNavOpen],
  );

  /* Payload sets closed nav to opacity:0 + inert. Keep it open on desktop; rail CSS handles width. */
  useLayoutEffect(() => {
    if (hydrated && isDesktop && !navOpen) {
      setNavOpen(true);
    }
  }, [hydrated, isDesktop, navOpen, setNavOpen]);

  const value = useMemo(
    () => ({ hydrated, isDesktop, rail, setRail }),
    [hydrated, isDesktop, rail, setRail],
  );

  return (
    <MapnaNavRailContext.Provider value={value}>{children}</MapnaNavRailContext.Provider>
  );
}

export function useMapnaNavRail() {
  const context = useContext(MapnaNavRailContext);

  if (!context) {
    throw new Error("useMapnaNavRail must be used within MapnaNavRailProvider");
  }

  return context;
}
