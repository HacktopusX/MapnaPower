"use client";

import { Hamburger, NavToggler } from "@payloadcms/ui";
import PayloadLogo from "@/components/PayloadLogo";

export function MapnaNavBrand() {
  return (
    <div className="mapna-nav-brand">
      <PayloadLogo />
      <div className="mapna-nav-brand__header">
        <div className="mapna-nav-brand__identity">
          <p className="mapna-nav-brand__subtitle">Content Management</p>
        </div>
        <NavToggler className="mapna-nav-brand__collapse">
          <Hamburger closeIcon="collapse" />
        </NavToggler>
      </div>
    </div>
  );
}

export default MapnaNavBrand;
