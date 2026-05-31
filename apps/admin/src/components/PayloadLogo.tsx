import React from "react";

const MAPNA_LOGO_EN_SRC = "/brand/mapna-logo-en-horizontal.png";

export function PayloadLogo() {
  return (
    <img
      src={MAPNA_LOGO_EN_SRC}
      alt="MAPNA Group"
      width={236}
      height={45}
      className="mapna-logo"
    />
  );
}

export default PayloadLogo;
