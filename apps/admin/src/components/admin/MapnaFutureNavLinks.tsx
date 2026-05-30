"use client";

const FUTURE_LINKS = ["Slides", "Forms", "Auctions", "Short Links", "Settings"];

export function MapnaFutureNavLinks() {
  return (
    <div className="mapna-nav-future">
      <p className="mapna-nav-future__label">Coming soon</p>
      <ul className="mapna-nav-future__list">
        {FUTURE_LINKS.map((label) => (
          <li key={label}>
            <span className="mapna-nav-future__item">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MapnaFutureNavLinks;
