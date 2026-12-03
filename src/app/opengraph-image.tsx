import { ImageResponse } from "next/og";

import { brandWordmark, logoMark } from "@/config/brand";
import { siteConfig } from "@/config/site";
import { themeMeta } from "@/config/theme";

/** Default social-share image (1200×630), generated once at build time. */
export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        gap: 64,
        padding: "0 96px",
        background: `radial-gradient(900px 500px at 85% 0%, ${themeMeta.accent}33, transparent 60%), ${themeMeta.primary}`,
        color: themeMeta.canvas,
      }}
    >
      <svg width="260" height="207" viewBox={logoMark.viewBox} fill="none">
        <defs>
          <linearGradient
            id="og-gold"
            gradientUnits="userSpaceOnUse"
            x1={logoMark.gradient.x1}
            y1={logoMark.gradient.y1}
            x2={logoMark.gradient.x2}
            y2={logoMark.gradient.y2}
          >
            <stop offset={logoMark.gradient.stops[0]} stopColor={themeMeta.accentSoft} />
            <stop offset={logoMark.gradient.stops[1]} stopColor={themeMeta.accent} />
            <stop offset={logoMark.gradient.stops[2]} stopColor={themeMeta.accentDeep} />
          </linearGradient>
        </defs>
        <path
          d={logoMark.arc}
          stroke="url(#og-gold)"
          strokeWidth={logoMark.arcWidth}
          strokeLinecap="round"
        />
        <path d={logoMark.letter} fill="url(#og-gold)" />
        <path d={logoMark.serifs} fill="url(#og-gold)" />
        <path d={logoMark.baseline} fill="url(#og-gold)" />
        <path
          d={logoMark.pulse}
          stroke="url(#og-gold)"
          strokeWidth={logoMark.pulseWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 76, letterSpacing: 10, fontWeight: 600 }}>
          {brandWordmark.primary}
        </div>
        <div style={{ fontSize: 24, letterSpacing: 6, color: themeMeta.accentSoft, marginTop: 8 }}>
          {brandWordmark.secondary}
        </div>
        <div style={{ fontSize: 30, marginTop: 40, color: themeMeta.canvas, opacity: 0.85 }}>
          {siteConfig.tagline}
        </div>
        <div style={{ fontSize: 24, marginTop: 12, color: themeMeta.accentSoft }}>
          Red Deer, Alberta
        </div>
      </div>
    </div>,
    size,
  );
}
