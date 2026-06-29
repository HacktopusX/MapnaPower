import type { NavItem } from "@/lib/navigation/config";

import { NavChevron } from "./NavChevron";

type MobileAccordionItemProps = {
  item: NavItem;
  open: boolean;
  onToggle: () => void;
  onNavigate: () => void;
};

export function MobileAccordionItem({
  item,
  open,
  onToggle,
  onNavigate,
}: MobileAccordionItemProps) {
  if (item.type === "link") {
    return (
      <a href={item.href} className="mobile-nav-link" onClick={onNavigate}>
        {item.label}
      </a>
    );
  }

  return (
    <div className="mobile-nav-accordion">
      {item.href ? (
        <a href={item.href} className="mobile-nav-link" onClick={onNavigate}>
          {item.label}
        </a>
      ) : null}
      <button
        type="button"
        className="mobile-nav-trigger"
        aria-expanded={open}
        onClick={onToggle}
      >
        {item.href ? "Browse sections" : item.label}
        <NavChevron expanded={open} />
      </button>
      {open && (
        <div className="mobile-nav-submenu">
          {item.columns.map((column, colIndex) =>
            column.sections.map((section) => (
              <div key={`${colIndex}-${section.title}`} className="mb-6 last:mb-0">
                {section.links.length > 0 && (
                  <>
                    <p className="mobile-nav-submenu-heading">{section.title}</p>
                    <ul className="space-y-2">
                      {section.links.map((link) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            className="mobile-nav-submenu-link"
                            onClick={onNavigate}
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {column.featured && section.links.length === 0 && (
                  <>
                    <p className="mobile-nav-submenu-heading">{section.title}</p>
                    <ul className="space-y-3">
                      {column.featured.map((featured) => (
                        <li key={featured.href}>
                          <a
                            href={featured.href}
                            className="mobile-nav-submenu-link"
                            onClick={onNavigate}
                          >
                            {featured.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            )),
          )}
        </div>
      )}
    </div>
  );
}
