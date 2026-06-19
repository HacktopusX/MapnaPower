import { NavHamburger, NavWrapper } from "@payloadcms/next/client";
import type { PayloadRequest, ServerProps } from "payload";

import { buildMapnaNavModel } from "@/nav/buildNavModel";

import MapnaNavBody from "./MapnaNavBody";
import MapnaNavBrand from "./MapnaNavBrand";
import MapnaNavControls from "./MapnaNavControls";
import MapnaNavShell from "./MapnaNavShell";
import MapnaNavUser from "./MapnaNavUser";

export type MapnaNavProps = {
  req?: PayloadRequest;
} & ServerProps;

const baseClass = "nav";

export default async function MapnaNav(props: MapnaNavProps) {
  const { payload, visibleEntities, req } = props;

  if (!payload?.config || !visibleEntities) return null;

  const adminRoute = payload.config.routes.admin;
  const model = buildMapnaNavModel(adminRoute, visibleEntities, req?.user?.roles);

  return (
    <NavWrapper baseClass={baseClass}>
      <MapnaNavShell>
        <MapnaNavBrand />

        <div className="mapna-nav__scroll">
          <MapnaNavBody model={model} />
        </div>

        <footer className="mapna-nav__footer">
          <div className="mapna-nav__controls">
            <MapnaNavControls />
          </div>
          <MapnaNavUser />
        </footer>
      </MapnaNavShell>

      <div className={`${baseClass}__header`}>
        <div className={`${baseClass}__header-content`}>
          <NavHamburger baseClass={baseClass} />
        </div>
      </div>
    </NavWrapper>
  );
}
