import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";
import { extractHostname } from "@/lib/format";

export const OG_SIZE = {
  width: 1200,
  height: 630,
};

interface OgCardOptions {
  kicker: string;
  title: string;
  subtitle: string;
  meta?: string;
}

export function renderOgCard({ kicker, title, subtitle, meta }: OgCardOptions) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0F0E0D",
          color: "#EFECE6",
          padding: "64px 72px",
          border: "1px solid #272420",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontFamily: "monospace",
            fontSize: 22,
            color: "#A8A29E",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 9999,
                backgroundColor: "#F59E0B",
              }}
            />
            <span style={{ color: "#F59E0B" }}>{kicker}</span>
          </div>
          {meta ? <span>{meta}</span> : null}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: title.length > 42 ? 56 : 68,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              color: "#EFECE6",
              maxWidth: 1020,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 26,
              lineHeight: 1.45,
              color: "#A8A29E",
              fontFamily: "sans-serif",
              maxWidth: 960,
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #272420",
            paddingTop: 28,
            fontFamily: "monospace",
            fontSize: 22,
            color: "#7D7771",
          }}
        >
          <span style={{ color: "#EFECE6" }}>{siteConfig.name}</span>
          <span>{extractHostname(siteConfig.url)}</span>
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
