import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { cases } from "@/lib/cases";

export const alt = "Dani Zein, AI systems engineer: I build the systems companies run on, and put AI into every workflow.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const root = process.cwd();
const file = (p: string) => readFile(path.join(root, p));

export default async function OpengraphImage() {
  const [bold, medium, logos] = await Promise.all([
    file("app/og/bricolage-800.woff"),
    file("app/og/bricolage-500.woff"),
    Promise.all(cases.map(async (c) => `data:image/png;base64,${(await file(`public${c.logo}`)).toString("base64")}`)),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px 56px",
          backgroundColor: "#fbfbfd",
          backgroundImage: "radial-gradient(circle at 92% 6%, rgba(168,129,63,.16), rgba(251,251,253,0) 45%)",
          fontFamily: "Bricolage",
          color: "#1d1d1f",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, fontWeight: 500, color: "#86868b", letterSpacing: -0.4 }}>Dani Zein · AI systems engineer</div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 70, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2.8 }}>
          <span>I build the systems</span>
          <span>companies run on,</span>
          <span style={{ color: "#86868b" }}>and put AI into</span>
          <span style={{ color: "#86868b" }}>every workflow.</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex" }}>
            {logos.map((src, i) => (
              <img
                key={i}
                src={src}
                width={48}
                height={48}
                alt=""
                style={{ borderRadius: 12, marginLeft: i === 0 ? 0 : -10, border: "2px solid #fbfbfd" }}
              />
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 22, fontWeight: 500, lineHeight: 1.3 }}>
            <span>Technical lead, Proof of Talk</span>
            <span style={{ color: "#86868b" }}>Lebanon, working worldwide</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bricolage", data: bold, weight: 800, style: "normal" },
        { name: "Bricolage", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
