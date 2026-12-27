import { ImageResponse } from "next/og";

const GOLD = "#d4af37";
const GOLD_SOFT = "#f0d98c";
const MUTED = "#b4b2cd";
const TEXT = "#e7e5f4";

function Diamond({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        background: GOLD,
        transform: "rotate(45deg)",
      }}
    />
  );
}

export function iconImage(size: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 85% 0%, #3b1d6e 0%, #070812 55%)",
        }}
      >
        <div
          style={{
            width: "86%",
            height: "86%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            border: `${Math.max(3, size / 64)}px solid ${GOLD}`,
            borderRadius: size * 0.08,
          }}
        >
          <div
            style={{
              fontSize: size * 0.52,
              color: GOLD_SOFT,
              lineHeight: 1,
              fontFamily: "serif",
            }}
          >
            名
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: size * 0.09,
              marginTop: size * 0.07,
            }}
          >
            <Diamond size={size * 0.035} />
            <Diamond size={size * 0.055} />
            <Diamond size={size * 0.035} />
          </div>
        </div>
      </div>
    ),
    { width: size, height: size }
  );
}

export function ogImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 85% 0%, #3b1d6e 0%, #070812 60%)",
          color: TEXT,
        }}
      >
        <div
          style={{
            width: 1128,
            height: 558,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            border: `3px solid ${GOLD}`,
            borderRadius: 28,
          }}
        >
          <div
            style={{
              fontSize: 30,
              letterSpacing: 14,
              color: MUTED,
              marginBottom: 36,
            }}
          >
            NAME GENERATOR
          </div>
          <div
            style={{
              fontSize: 84,
              color: GOLD_SOFT,
              fontFamily: "serif",
              lineHeight: 1.25,
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div>階層・時代別</div>
            <div>名前ジェネレーター</div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 42,
              marginTop: 42,
              marginBottom: 36,
            }}
          >
            <Diamond size={12} />
            <Diamond size={18} />
            <Diamond size={12} />
          </div>
          <div style={{ fontSize: 34 }}>
            地域・身分・性別・時代を指定して、名前と幼名を生成
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
