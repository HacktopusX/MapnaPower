import type { AdminViewServerProps, ServerProps } from "payload";

import { RenderServerComponent } from "@payloadcms/ui/elements/RenderServerComponent";
import { redirect } from "next/navigation";
import { getSafeRedirect } from "payload/shared";
import React, { Fragment } from "react";

import PayloadLogo from "@/components/PayloadLogo";

import MapnaLoginForm from "./MapnaLoginForm";

export const loginBaseClass = "login";

export default function MapnaLoginView({ initPageResult, params, searchParams }: AdminViewServerProps) {
  const { locale, permissions, req } = initPageResult;
  const resolvedSearchParams = searchParams ?? {};

  const {
    i18n,
    payload: { config },
    payload,
    user,
  } = req;

  const {
    admin: { components: { afterLogin, beforeLogin } = {}, user: userSlug },
    routes: { admin },
  } = config;

  const redirectTo = resolvedSearchParams.redirect;
  const redirectUrl =
    redirectTo === undefined
      ? admin
      : getSafeRedirect({ fallbackTo: admin, redirectTo });

  if (user) {
    redirect(redirectUrl);
  }

  const collectionConfig = payload.collections[userSlug as keyof typeof payload.collections]?.config;

  const prefillAutoLogin =
    typeof config.admin?.autoLogin === "object" && config.admin?.autoLogin.prefillOnly;

  const prefillEmail =
    prefillAutoLogin && typeof config.admin?.autoLogin === "object"
      ? config.admin?.autoLogin.email
      : undefined;

  const prefillPassword =
    prefillAutoLogin && typeof config.admin?.autoLogin === "object"
      ? config.admin?.autoLogin.password
      : undefined;

  const serverProps = {
    i18n,
    locale,
    params: params ?? {},
    payload,
    permissions,
    searchParams: resolvedSearchParams,
    user: user ?? undefined,
  } satisfies ServerProps;

  return (
    <Fragment>
      <div className={`${loginBaseClass}__brand`}>
        <PayloadLogo />
      </div>
      {RenderServerComponent({
        Component: beforeLogin,
        importMap: payload.importMap,
        serverProps,
      })}
      {!collectionConfig?.auth?.disableLocalStrategy && (
        <MapnaLoginForm
          prefillEmail={prefillEmail}
          prefillPassword={prefillPassword}
          searchParams={resolvedSearchParams}
        />
      )}
      {RenderServerComponent({
        Component: afterLogin,
        importMap: payload.importMap,
        serverProps,
      })}
    </Fragment>
  );
}
