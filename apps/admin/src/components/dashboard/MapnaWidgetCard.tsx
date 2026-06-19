import type { ReactNode } from "react";

type MapnaWidgetCardProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

export function MapnaWidgetCard({ title, children, className }: MapnaWidgetCardProps) {
  return (
    <div className={`card mapna-widget${className ? ` ${className}` : ""}`}>
      <h3 className="mapna-widget__title">{title}</h3>
      <div className="mapna-widget__body">{children}</div>
    </div>
  );
}

export default MapnaWidgetCard;
