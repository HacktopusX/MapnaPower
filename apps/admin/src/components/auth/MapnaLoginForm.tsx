"use client";

import type { UserWithToken } from "@payloadcms/ui";
import type { FormState } from "payload";

import {
  EmailField,
  Form,
  Link,
  PasswordField,
  useAuth,
  useConfig,
  useTranslation,
} from "@payloadcms/ui";
import { email, formatAdminURL, getSafeRedirect } from "payload/shared";

import MapnaLoginButton from "./MapnaLoginButton";

const baseClass = "login__form";

type MapnaLoginFormProps = {
  prefillEmail?: string;
  prefillPassword?: string;
  searchParams: { [key: string]: string | string[] | undefined };
};

export function MapnaLoginForm({
  prefillEmail,
  prefillPassword,
  searchParams,
}: MapnaLoginFormProps) {
  const { config } = useConfig();

  const {
    admin: {
      routes: { forgot: forgotRoute },
      user: userSlug,
    },
    routes: { admin: adminRoute, api: apiRoute },
  } = config;

  const { t } = useTranslation();
  const { setUser } = useAuth();

  const initialState: FormState = {
    email: {
      initialValue: prefillEmail ?? undefined,
      valid: true,
      value: prefillEmail ?? undefined,
    },
    password: {
      initialValue: prefillPassword ?? undefined,
      valid: true,
      value: prefillPassword ?? undefined,
    },
  };

  const handleLogin = (data: unknown) => {
    setUser(data as UserWithToken);
  };

  const redirectTo = searchParams.redirect;
  const safeRedirect =
    redirectTo === undefined
      ? adminRoute
      : getSafeRedirect({ fallbackTo: adminRoute, redirectTo });

  return (
    <Form
      action={formatAdminURL({
        apiRoute,
        path: `/${userSlug}/login`,
      })}
      className={baseClass}
      disableSuccessStatus
      initialState={initialState}
      method="POST"
      onSuccess={handleLogin}
      redirect={safeRedirect}
      waitForAutocomplete
    >
      <div className={`${baseClass}__inputWrap`}>
        <EmailField
          field={{
            name: "email",
            admin: {
              autoComplete: "email",
            },
            label: t("general:email"),
            required: true,
          }}
          path="email"
          validate={email}
        />
        <PasswordField
          field={{
            name: "password",
            label: t("general:password"),
            required: true,
          }}
          path="password"
        />
      </div>
      <Link
        className="mapna-login-form__forgot"
        href={formatAdminURL({
          adminRoute,
          path: forgotRoute,
        })}
        prefetch={false}
      >
        {t("authentication:forgotPasswordQuestion")}
      </Link>
      <MapnaLoginButton>{t("authentication:login")}</MapnaLoginButton>
    </Form>
  );
}

export default MapnaLoginForm;
