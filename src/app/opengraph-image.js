import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Better Okay — Custom Software Development & SaaS Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logoData = await readFile(
    join(process.cwd(), "public/logos/betterokay-logo-white.png"),
    "base64"
  );
  const logoSrc = `data:image/png;base64,${logoData}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#030303",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -120,
            left: "50%",
            transform: "translateX(-50%)",
            width: 700,
            height: 400,
            borderRadius: "50%",
            background: "rgba(147, 51, 234, 0.35)",
            filter: "blur(120px)",
            display: "flex",
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element -- next/og runs outside the Next Image pipeline */}
        <img src={logoSrc} width={462} height={96} alt="" />
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 28,
            color: "#a1a1aa",
            fontWeight: 400,
          }}
        >
          Custom Software Development &amp; SaaS Studio
        </div>
      </div>
    ),
    { ...size }
  );
}
