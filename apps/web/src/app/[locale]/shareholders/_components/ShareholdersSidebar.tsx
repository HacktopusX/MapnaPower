import Link from "next/link";

import { SHAREHOLDERS_NAV_LINKS } from "@/lib/content/shareholders";

type ShareholdersSidebarProps = {
  currentPath: string;
};

export function ShareholdersSidebar({ currentPath }: ShareholdersSidebarProps) {
  return (
    <aside className="sh-sidebar" aria-label="Shareholders navigation">
      <div className="sh-sidebar-card">
        <h2 className="sh-sidebar-title">Investor relations</h2>
        <nav aria-label="Shareholders sections">
          <ul className="sh-sidebar-list">
            {SHAREHOLDERS_NAV_LINKS.map((link) => {
              const active = currentPath === link.href;

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`sh-sidebar-link${active ? " sh-sidebar-link--active" : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
