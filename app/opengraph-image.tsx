import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { cases } from "@/lib/cases";

export const alt = "Dani Zein: I build AI systems for any company, and put AI into any workflow. 7 products shipped.";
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
          backgroundColor: "#000",
          backgroundImage:
            "radial-gradient(circle at 88% 8%, rgba(250,162,27,.30), rgba(0,0,0,0) 42%), radial-gradient(circle at 100% 100%, rgba(86,86,255,.26), rgba(0,0,0,0) 40%)",
          fontFamily: "Bricolage",
          color: "#f4f4f2",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, fontWeight: 500, color: "#a3a6ad", letterSpacing: -0.4 }}>Dani Zein · AI systems, end to end</div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 70, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2.8 }}>
          <span>I build AI systems</span>
          <span>for any company,</span>
          <span style={{ color: "#a3a6ad" }}>and put AI into</span>
          <span style={{ color: "#a3a6ad" }}>any workflow.</span>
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
                style={{ borderRadius: 12, marginLeft: i === 0 ? 0 : -10, border: "2px solid #000" }}
              />
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 22, fontWeight: 500, lineHeight: 1.3 }}>
            <span>{cases.length} products shipped</span>
            <span style={{ color: "#8b8e96" }}>Lebanon, working worldwide</span>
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
