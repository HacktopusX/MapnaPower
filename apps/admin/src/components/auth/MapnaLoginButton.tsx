"use client";

import { FormSubmit } from "@payloadcms/ui";
import type { ReactNode } from "react";

type MapnaLoginButtonProps = {
  children: ReactNode;
};

/** Branded submit control for the admin login form. */
export function MapnaLoginButton({ children }: MapnaLoginButtonProps) {
  return (
    <FormSubmit
      className="mapna-auth-btn mapna-auth-btn--primary mapna-login-btn"
      size="large"
    >
      {children}
    </FormSubmit>
  );
}

export default MapnaLoginButton;
