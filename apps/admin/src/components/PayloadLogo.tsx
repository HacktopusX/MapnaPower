import React from "react";

export function PayloadLogo() {
  return (
    <svg
      className="mapna-logo"
      viewBox="0 0 140 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="MAPNA Group"
      role="img"
    >
      <text
        x="0"
        y="26"
        fontFamily="Montserrat, sans-serif"
        fontSize="28"
        fontWeight="800"
        letterSpacing="0.06em"
      >
        <tspan className="mapna-logo__map">MAP</tspan>
        <tspan className="mapna-logo__na">NA</tspan>
      </text>
    </svg>
  );
}

export default PayloadLogo;
