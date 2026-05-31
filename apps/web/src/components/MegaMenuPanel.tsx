import type { MegaMenuColumn, NavSection } from "@/lib/navConfig";

function MenuSection({ section }: { section: NavSection }) {
  if (section.links.length === 0) return null;

  return (
    <div className="mega-menu-section">
      <h3 className="mega-menu-heading">{section.title}</h3>
      <ul className="mega-menu-links">
        {section.links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="mega-menu-link">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MenuColumn({ column }: { column: MegaMenuColumn }) {
  const hasFeatured = column.featured && column.featured.length > 0;
  const hasImage = column.image;

  return (
    <div className="mega-menu-column">
      {column.sections.map((section) => {
        if (hasFeatured && section.links.length === 0) {
          return (
            <div key={section.title} className="mega-menu-section">
              <h3 className="mega-menu-heading">{section.title}</h3>
              <ul className="mega-menu-featured">
                {column.featured!.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="mega-menu-featured-link">
                      <span className="mega-menu-featured-title">{item.title}</span>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        width={120}
                        height={80}
                        className="mega-menu-featured-image"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        }

        return <MenuSection key={section.title} section={section} />;
      })}

      {hasImage && (
        <div className="mega-menu-products">
          <h3 className="mega-menu-heading">
            {column.sections.find((section) => section.title)?.title ?? "Products"}
          </h3>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={hasImage.src}
            alt={hasImage.alt}
            width={480}
            height={200}
            className="mega-menu-products-image"
          />
          <ul className="mega-menu-products-links">
            {hasImage.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="mega-menu-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

interface MegaMenuPanelProps {
  columns: MegaMenuColumn[];
  menuId: string;
  labelledBy: string;
}

export function MegaMenuPanel({ columns, menuId, labelledBy }: MegaMenuPanelProps) {
  return (
    <div
      id={menuId}
      role="region"
      aria-labelledby={labelledBy}
      className="mega-menu-panel"
    >
      <div
        className="container-content mega-menu-inner"
        style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}
      >
        {columns.map((column, index) => (
          <MenuColumn key={index} column={column} />
        ))}
      </div>
    </div>
  );
}
