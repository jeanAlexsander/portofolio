import { ImageResponse } from "next/og";

export const alt =
  "Jean Alexsander Caesar — Web Developer (Full-Stack), portofolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#12121a",
          backgroundImage:
            "radial-gradient(circle at 85% 10%, rgba(99,102,241,0.45), transparent 55%), radial-gradient(circle at 10% 90%, rgba(139,92,246,0.28), transparent 50%)",
          color: "#f5f5fa",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 18,
              backgroundColor: "#6366f1",
              color: "#ffffff",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            JC
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 20, letterSpacing: 4, color: "#a5b4fc" }}>
              PORTOFOLIO
            </span>
            <span style={{ fontSize: 18, color: "#9ca3af" }}>
              Web Developer Portfolio
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            Jean Alexsander Caesar
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 18,
              fontSize: 34,
              color: "#a5b4fc",
            }}
          >
            Web Developer (Full-Stack)
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 30,
              fontSize: 24,
              color: "#9ca3af",
            }}
          >
            Next.js · React · TypeScript · Tailwind CSS · Supabase
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#9ca3af",
          }}
        >
          <span>Lulusan Informatika — Universitas Atma Jaya Yogyakarta</span>
          <span style={{ color: "#a5b4fc" }}>GPA 3.47 / 4.00</span>
        </div>
      </div>
    ),
    size,
  );
}
