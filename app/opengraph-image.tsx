import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "linear-gradient(135deg, #0d1526 0%, #131b2d 55%, #0c2a30 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <div
            style={{
              width: 104,
              height: 104,
              borderRadius: 26,
              background: "linear-gradient(135deg, #2dd4bf 0%, #0d9488 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#0d1526",
              fontSize: 48,
              fontWeight: 800,
            }}
          >
            BSS
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                color: "#5eead4",
                fontSize: 26,
                letterSpacing: 8,
                textTransform: "uppercase",
                fontWeight: 700,
              }}
            >
              Bangladesh
            </div>
            <div style={{ color: "#ffffff", fontSize: 68, fontWeight: 800, lineHeight: 1.1 }}>
              Semiconductor Society
            </div>
          </div>
        </div>
        <div
          style={{
            marginTop: 48,
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div style={{ width: 56, height: 4, borderRadius: 2, background: "#2dd4bf" }} />
          <div style={{ color: "#94a3b8", fontSize: 30 }}>{siteConfig.tagline}</div>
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
                  border: "1px solid rgba(45,212,191,0.4)",
                  color: "#5eead4",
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
