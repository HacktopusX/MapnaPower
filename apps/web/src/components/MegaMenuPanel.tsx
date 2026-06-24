import { MenuColumn } from "@/components/mega-menu/MenuColumn";
import type { MegaMenuColumn } from "@/lib/navigation/config";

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
