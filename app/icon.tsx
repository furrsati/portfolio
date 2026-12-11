import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1d1d1f",
          borderRadius: 16,
          color: "#fbfbfd",
          fontSize: 34,
          fontWeight: 700,
          letterSpacing: -2,
        }}
      >
        DZ
      </div>
    ),
    size,
  );
}
