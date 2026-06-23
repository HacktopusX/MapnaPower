"use client";

import { Link, useAuth } from "@payloadcms/ui";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

import { MapnaNavExternalIcon, MapnaNavIcon } from "@/nav/icons";
import type { MapnaNavLink, MapnaNavModel, MapnaNavSection } from "@/nav/types";

import { useMapnaNavRail } from "./MapnaNavRailContext";

const STORAGE_KEY = "mapna-nav-sections";

type MapnaNavBodyProps = {
  model: MapnaNavModel;
};

function isLinkActive(pathname: string, href: string, match: "exact" | "prefix" = "prefix"): boolean {
  if (!href || href === "#") return false;
  const normalized = href.replace(/\/$/, "");
  const path = pathname.replace(/\/$/, "");
  if (path === normalized) return true;
  if (match === "exact") return false;
  return path.startsWith(`${normalized}/`);
}

function NavLinkItem({ link, iconRail }: { link: MapnaNavLink; iconRail: boolean }) {
  const pathname = usePathname();
  const active = !link.disabled && isLinkActive(pathname, link.href, link.match ?? "prefix");
  const className = [
    "mapna-nav__link",
    active && "mapna-nav__link--active",
    link.external && "mapna-nav__link--external",
    link.disabled && "mapna-nav__link--disabled",
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {link.external ? (
        <MapnaNavExternalIcon />
      ) : (
        <MapnaNavIcon id={link.id} label={link.label} />
      )}
      <span className="mapna-nav__link-label">{link.label}</span>
      {link.badge ? <span className="mapna-nav__link-badge">{link.badge}</span> : null}
      {link.external ? (
        <span className="mapna-nav__link-external" aria-hidden="true">
          ↗
        </span>
      ) : null}
    </>
  );

  const tooltipProps = iconRail
    ? { title: link.label, "aria-label": link.label }
    : {};

  if (link.disabled) {
    return (
      <span className={className} aria-disabled="true" {...tooltipProps}>
        {content}
      </span>
    );
  }

  if (link.external) {
    return (
      <a
        className={className}
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        {...tooltipProps}
      >
        {content}
      </a>
    );
  }

  if (active) {
    return (
      <span className={className} aria-current="page" {...tooltipProps}>
        {content}
      </span>
    );
  }

  return (
    <Link className={className} href={link.href} prefetch={false} {...tooltipProps}>
      {content}
    </Link>
  );
}

function NavSectionBlock({
  section,
  open,
  onToggle,
  iconRail,
}: {
  section: MapnaNavSection;
  open: boolean;
  onToggle: () => void;
  iconRail: boolean;
}) {
  const sectionId = `mapna-nav-section-${section.id}`;
  const showItems = iconRail || !section.collapsible || open;

  return (
    <div className={`mapna-nav__section${open ? " mapna-nav__section--open" : ""}`}>
      {!iconRail && section.collapsible ? (
        <button
          type="button"
          className="mapna-nav__section-toggle"
          aria-expanded={open}
          aria-controls={sectionId}
          onClick={onToggle}
        >
          <span className="mapna-nav__section-label">{section.label}</span>
          <span className="mapna-nav__section-chevron" aria-hidden="true">
            {open ? "−" : "+"}
          </span>
        </button>
      ) : !iconRail ? (
        <p className="mapna-nav__section-label mapna-nav__section-label--static">
          {section.label}
        </p>
      ) : null}
      {showItems && (
        <ul id={sectionId} className="mapna-nav__list">
          {section.items.map((link) => (
            <li key={link.id}>
              <NavLinkItem link={link} iconRail={iconRail} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function canAccessNavLink(link: MapnaNavLink, userRoles: string[] | undefined): boolean {
  if (!link.roles?.length) return true;
  if (!userRoles?.length) return true;
  return userRoles.some((role) => link.roles?.includes(role));
}

function filterNavModelByRoles(model: MapnaNavModel, userRoles: string[] | undefined): MapnaNavModel {
  const filterLinks = (links: MapnaNavLink[]) =>
    links.filter((link) => canAccessNavLink(link, userRoles));

  const sections = model.sections
    .map((section) => ({
      ...section,
      items: filterLinks(section.items),
    }))
    .filter((section) => section.items.length > 0);

  return {
    topLinks: filterLinks(model.topLinks),
    sections,
  };
}

function readStoredOpenState(sections: MapnaNavSection[]): Record<string, boolean> {
  if (typeof window === "undefined") {
    return Object.fromEntries(sections.map((s) => [s.id, s.defaultOpen]));
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return Object.fromEntries(sections.map((s) => [s.id, s.defaultOpen]));
    }
    const parsed = JSON.parse(raw) as Record<string, boolean>;
    return Object.fromEntries(
      sections.map((s) => [s.id, parsed[s.id] ?? s.defaultOpen]),
    );
  } catch {
    return Object.fromEntries(sections.map((s) => [s.id, s.defaultOpen]));
  }
}

export default function MapnaNavBody({ model }: MapnaNavBodyProps) {
  const { user } = useAuth();
  const { hydrated, rail } = useMapnaNavRail();
  const userRoles =
    user && typeof user === "object" && "roles" in user && Array.isArray(user.roles)
      ? (user.roles as string[])
      : undefined;
  const visibleModel = useMemo(
    () => filterNavModelByRoles(model, userRoles),
    [model, userRoles],
  );
  const [openSections, setOpenSections] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(visibleModel.sections.map((s) => [s.id, s.defaultOpen])),
  );

  /* Until client preferences hydrate, keep SSR-shaped DOM (expanded, not rail). */
  const iconRail = hydrated && rail;

  useEffect(() => {
    setOpenSections(readStoredOpenState(visibleModel.sections));
  }, [visibleModel.sections]);

  const toggleSection = useCallback((sectionId: string) => {
    setOpenSections((prev) => {
      const next = { ...prev, [sectionId]: !prev[sectionId] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore quota errors */
      }
      return next;
    });
  }, []);

  return (
    <nav
      className={`mapna-nav__menu${iconRail ? " mapna-nav__menu--icon-rail" : ""}`}
      aria-label="Main"
    >
      {visibleModel.topLinks.length > 0 && (
        <ul className="mapna-nav__list mapna-nav__list--top">
          {visibleModel.topLinks.map((link) => (
            <li key={link.id}>
              <NavLinkItem link={link} iconRail={iconRail} />
            </li>
          ))}
        </ul>
      )}

      {visibleModel.sections.map((section) => (
        <NavSectionBlock
          key={section.id}
          section={section}
          open={openSections[section.id] ?? section.defaultOpen}
          onToggle={() => toggleSection(section.id)}
          iconRail={iconRail}
        />
      ))}
    </nav>
  );
}
