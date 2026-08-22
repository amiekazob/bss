import { ImageResponse } from "next/og";
import { wings } from "@/content/wings";
import { siteConfig } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateImageMetadata() {
  return wings.map((wing) => ({
    id: wing.id,
    alt: `${wing.title} | ${siteConfig.name}`,
    contentType,
    size,
  }));
}

export default async function WingOgImage({
  params,
}: {
  params: Promise<{ wingId: string }>;
}) {
  const { wingId } = await params;
  const wing = wings.find((candidate) => candidate.id === wingId);

  if (!wing) {
    return new ImageResponse(
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          color: "#7c3aed",
          fontSize: 40,
          fontWeight: 800,
        }}
      >
        {siteConfig.name}
      </div>,
      size,
    );
  }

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
        <div
          style={{
            color: "#7c3aed",
            fontSize: 24,
            letterSpacing: 6,
            textTransform: "uppercase",
            fontWeight: 700,
          }}
        >
          {wing.deanTitle}
        </div>
        <div
          style={{
            marginTop: 24,
            color: "#0f172a",
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.15,
            maxWidth: 1000,
          }}
        >
          {wing.title}
        </div>
        <div
          style={{
            marginTop: 40,
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div style={{ width: 56, height: 4, borderRadius: 2, background: "#7c3aed" }} />
          <div style={{ color: "#475569", fontSize: 26 }}>
            {wing.divisions.length} divisions · {siteConfig.name}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
