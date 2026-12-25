import { ImageResponse } from "next/og";

export const alt = "The Great Perhaps — For Savannah";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const SPROCKET_COUNT = 16;

export default function OpenGraphImage() {
  const sprockets = Array.from({ length: SPROCKET_COUNT }, (_, i) => i);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#0A0A0B",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          color: "#F4F2ED",
          fontFamily: "monospace",
          position: "relative",
        }}
      >
        {/* Top 35mm sprocket rail */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "22px 36px",
            backgroundColor: "#141416",
            borderBottom: "1px solid #262629",
          }}
        >
          {sprockets.map((i) => (
            <div
              key={`top-${i}`}
              style={{
                width: 38,
                height: 24,
                borderRadius: 4,
                backgroundColor: "#0A0A0B",
                border: "1px solid #262629",
              }}
            />
          ))}
        </div>

        {/* Main frame body */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            padding: "48px 72px",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          {/* Corner SELECT mark */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div
              style={{
                fontSize: 18,
                letterSpacing: "0.18em",
                color: "#D99B52",
                display: "flex",
              }}
            >
              ROLL 01 // DEC 25, 2026 · PORTRA 400
            </div>
            <div
              style={{
                fontSize: 16,
                letterSpacing: "0.22em",
                color: "#E04F3E",
                border: "1.5px solid #E04F3E",
                padding: "6px 14px",
                display: "flex",
              }}
            >
              SELECT
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 18,
            }}
          >
            <div
              style={{
                fontSize: 96,
                fontFamily: "Georgia, serif",
                color: "#F4F2ED",
                letterSpacing: "-0.02em",
                lineHeight: 1,
                display: "flex",
              }}
            >
              The Great Perhaps
            </div>
            <div
              style={{
                fontSize: 22,
                fontFamily: "sans-serif",
                color: "#A1A1AA",
                letterSpacing: "0.06em",
                display: "flex",
              }}
            >
              Contact Sheet No. 01 — Curated for Savannah
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid #262629",
              paddingTop: 22,
              fontSize: 16,
              letterSpacing: "0.16em",
              color: "#71717A",
            }}
          >
            <div style={{ display: "flex" }}>DAYS TALKING: 07</div>
            <div style={{ display: "flex", color: "#D99B52" }}>
              01A · 02A · 03A · 04A · 05A · 06A
            </div>
            <div style={{ display: "flex" }}>ARCHIVAL PROOF</div>
          </div>
        </div>

        {/* Bottom 35mm sprocket rail */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "22px 36px",
            backgroundColor: "#141416",
            borderTop: "1px solid #262629",
          }}
        >
          {sprockets.map((i) => (
            <div
              key={`bottom-${i}`}
              style={{
                width: 38,
                height: 24,
                borderRadius: 4,
                backgroundColor: "#0A0A0B",
                border: "1px solid #262629",
              }}
            />
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
