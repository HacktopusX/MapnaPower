"use client";

import { Hamburger, NavToggler, useNav } from "@payloadcms/ui";

import PayloadIcon from "@/components/PayloadIcon";
import PayloadLogo from "@/components/PayloadLogo";

import { useMapnaNavRail } from "./MapnaNavRailContext";

const BASE_CLASS = "mapna-nav-brand";

export function MapnaNavBrand() {
  const { navOpen } = useNav();
  const { isDesktop, setRail } = useMapnaNavRail();

  return (
    <div className={BASE_CLASS}>
      <div className={`${BASE_CLASS}__expanded`}>
        <PayloadLogo />
        <div className={`${BASE_CLASS}__header`}>
          <div className={`${BASE_CLASS}__identity`}>
            <p className={`${BASE_CLASS}__subtitle`}>Content Management</p>
          </div>
          {isDesktop ? (
            <button
              type="button"
              aria-label="Collapse sidebar"
              className={`${BASE_CLASS}__toggle ${BASE_CLASS}__toggle--collapse`}
              onClick={() => setRail(true)}
            >
              <Hamburger closeIcon="collapse" isActive />
            </button>
          ) : (
            <NavToggler
              aria-label={navOpen ? "Close menu" : "Open menu"}
              className={`${BASE_CLASS}__toggle ${BASE_CLASS}__toggle--collapse`}
            >
              <Hamburger closeIcon="collapse" isActive={navOpen} />
            </NavToggler>
          )}
        </div>
      </div>

      <div className={`${BASE_CLASS}__collapsed`}>
        <PayloadIcon />
        <button
          type="button"
          aria-label="Expand sidebar"
          className={`${BASE_CLASS}__toggle ${BASE_CLASS}__toggle--expand`}
          onClick={() => setRail(false)}
        >
          <Hamburger isActive={false} />
        </button>
      </div>
    </div>
  );
}

export default MapnaNavBrand;
