import { ImageResponse } from "next/og";

import { SITE_NAME, SITE_TAGLINE } from "@/lib/seo/metadata";

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
} as const;

export const ogImageRouteConfig = {
  ...OG_IMAGE_SIZE,
  contentType: "image/png" as const,
};

const BRAND = {
  bg: "#0a1628",
  accent: "#c8102e",
  text: "#ffffff",
  muted: "#94a3b8",
} as const;

type OgImageOptions = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
};

function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1).trimEnd()}…`;
}

export function createOgImage({ title, subtitle, eyebrow }: OgImageOptions) {
  const displayTitle = truncate(title, eyebrow ? 100 : 72);
  const displaySubtitle = subtitle ? truncate(subtitle, 140) : SITE_TAGLINE;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: BRAND.bg,
          padding: "64px 72px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {eyebrow ? (
            <p
              style={{
                margin: 0,
                color: BRAND.accent,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              {eyebrow}
            </p>
          ) : null}
          <p
            style={{
              margin: 0,
              color: BRAND.muted,
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {SITE_NAME}
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <p
            style={{
              margin: 0,
              color: BRAND.text,
              fontSize: displayTitle.length > 60 ? 48 : 56,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              maxWidth: 980,
            }}
          >
            {displayTitle}
          </p>
          <p
            style={{
              margin: 0,
              color: BRAND.muted,
              fontSize: 26,
              lineHeight: 1.4,
              maxWidth: 900,
            }}
          >
            {displaySubtitle}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              width: 56,
              height: 6,
              backgroundColor: BRAND.accent,
            }}
          />
          <p
            style={{
              margin: 0,
              color: BRAND.muted,
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {SITE_TAGLINE}
          </p>
        </div>
      </div>
    ),
    OG_IMAGE_SIZE,
  );
}
