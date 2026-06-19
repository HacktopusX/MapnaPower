"use client";

import { Link } from "@payloadcms/ui";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import type { MapnaNavLink, MapnaNavModel, MapnaNavSection } from "@/nav/types";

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

function NavLinkItem({ link }: { link: MapnaNavLink }) {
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
      <span className="mapna-nav__link-label">{link.label}</span>
      {link.badge ? <span className="mapna-nav__link-badge">{link.badge}</span> : null}
      {link.external ? (
        <span className="mapna-nav__link-external" aria-hidden="true">
          ↗
        </span>
      ) : null}
    </>
  );

  if (link.disabled) {
    return (
      <span className={className} aria-disabled="true">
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
      >
        {content}
      </a>
    );
  }

  if (active) {
    return (
      <span className={className} aria-current="page">
        {content}
      </span>
    );
  }

  return (
    <Link className={className} href={link.href} prefetch={false}>
      {content}
    </Link>
  );
}

function NavSectionBlock({
  section,
  open,
  onToggle,
}: {
  section: MapnaNavSection;
  open: boolean;
  onToggle: () => void;
}) {
  const sectionId = `mapna-nav-section-${section.id}`;

  return (
    <div className={`mapna-nav__section${open ? " mapna-nav__section--open" : ""}`}>
      {section.collapsible ? (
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
      ) : (
        <p className="mapna-nav__section-label mapna-nav__section-label--static">
          {section.label}
        </p>
      )}
      {(!section.collapsible || open) && (
        <ul id={sectionId} className="mapna-nav__list">
          {section.items.map((link) => (
            <li key={link.id}>
              <NavLinkItem link={link} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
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
  const [openSections, setOpenSections] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(model.sections.map((s) => [s.id, s.defaultOpen])),
  );

  useEffect(() => {
    setOpenSections(readStoredOpenState(model.sections));
  }, [model.sections]);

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
    <nav className="mapna-nav__menu" aria-label="Main">
      {model.topLinks.length > 0 && (
        <ul className="mapna-nav__list mapna-nav__list--top">
          {model.topLinks.map((link) => (
            <li key={link.id}>
              <NavLinkItem link={link} />
            </li>
          ))}
        </ul>
      )}

      {model.sections.map((section) => (
        <NavSectionBlock
          key={section.id}
          section={section}
          open={openSections[section.id] ?? section.defaultOpen}
          onToggle={() => toggleSection(section.id)}
        />
      ))}
    </nav>
  );
}
