type ContentBulletListProps = {
  items: readonly string[];
  className?: string;
};

export function ContentBulletList({ items, className = "space-y-4" }: ContentBulletListProps) {
  return (
    <ul className={`about-honors-list ${className}`}>
      {items.map((item) => (
        <li key={item.slice(0, 60)} className="text-[15px] leading-[1.75] text-text-muted">
          {item}
        </li>
      ))}
    </ul>
  );
}
