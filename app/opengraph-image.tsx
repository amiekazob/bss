import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logoData = await readFile(
  join(process.cwd(), "public/images/bss-logo-symbol.png"),
  "base64",
);
const logoSrc = `data:image/png;base64,${logoData}`;

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: 24,
              border: "1px solid #e5e7eb",
              background: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {/* ImageResponse requires a native img element for embedded local assets. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              alt="Bangladesh Semiconductor Society emblem"
              width={106}
              height={106}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                color: "#ea580c",
                fontSize: 26,
                letterSpacing: 8,
                textTransform: "uppercase",
                fontWeight: 700,
              }}
            >
              Bangladesh
            </div>
            <div style={{ color: "#0f172a", fontSize: 68, fontWeight: 800, lineHeight: 1.1 }}>
              Semiconductor Society
            </div>
          </div>
        </div>
        <div style={{ marginTop: 48, display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 56, height: 4, borderRadius: 2, background: "#ea580c" }} />
          <div style={{ color: "#475569", fontSize: 30 }}>{siteConfig.tagline}</div>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 40 }}>
          {["Research", "Education", "Industry", "Policy", "Publications", "Events"].map(
            (item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  padding: "10px 22px",
                  borderRadius: 999,
                  border: "1px solid #fdba74",
                  color: "#c2410c",
                  fontSize: 22,
                }}
              >
                {item}
              </div>
            ),
          )}
        </div>
      </div>
    ),
    size,
  );
}
