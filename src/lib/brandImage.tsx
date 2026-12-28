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
              fontSize: 28,
              letterSpacing: 12,
              color: MUTED,
              marginBottom: 30,
            }}
          >
            WORLD NAME GENERATOR
          </div>
          <div
            style={{
              fontSize: 88,
              color: GOLD_SOFT,
              fontFamily: "serif",
              lineHeight: 1.3,
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div>世界人名</div>
            <div>ジェネレーター</div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 42,
              marginTop: 36,
              marginBottom: 28,
            }}
          >
            <Diamond size={12} />
            <Diamond size={18} />
            <Diamond size={12} />
          </div>
          <div style={{ fontSize: 32 }}>
            国・地域 × 時代 × 身分 × 性別
          </div>
          <div style={{ fontSize: 22, color: MUTED, marginTop: 14 }}>
            小説・ゲームのキャラクターづくりに
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}

const SAMPLE_NAMES = [
  { native: "佐藤 葵", katakana: "サトウ アオイ" },
  { native: "Emma Larsson", katakana: "エマ・ラーソン" },
  { native: "Иванова Анна", katakana: "イワノワ・アンナ" },
  { native: "Camille Moreau", katakana: "カミーユ・モロー" },
];

export function screenshotImage(width: number, height: number) {
  const narrow = height > width;
  const scale = narrow ? width / 750 : width / 1280;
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
          background:
            "radial-gradient(circle at 85% 0%, #3b1d6e 0%, #070812 60%)",
          color: TEXT,
          padding: 48 * scale,
        }}
      >
        <div
          style={{
            fontSize: 26 * scale,
            letterSpacing: 10 * scale,
            color: MUTED,
            marginBottom: 24 * scale,
          }}
        >
          WORLD NAME GENERATOR
        </div>
        <div
          style={{
            fontSize: (narrow ? 76 : 84) * scale,
            color: GOLD_SOFT,
            fontFamily: "serif",
            lineHeight: 1.25,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div>世界人名</div>
          <div>ジェネレーター</div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 36 * scale,
            marginTop: 32 * scale,
            marginBottom: 32 * scale,
          }}
        >
          <Diamond size={12 * scale} />
          <Diamond size={18 * scale} />
          <Diamond size={12 * scale} />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: narrow ? "column" : "row",
            gap: 20 * scale,
          }}
        >
          {SAMPLE_NAMES.map((name) => (
            <div
              key={name.native}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                border: `2px solid ${GOLD}`,
                borderRadius: 20 * scale,
                padding: `${20 * scale}px ${28 * scale}px`,
                background: "rgba(255,255,255,0.04)",
              }}
            >
              <div style={{ fontSize: 34 * scale, fontFamily: "serif" }}>
                {name.native}
              </div>
              <div
                style={{
                  fontSize: 20 * scale,
                  color: MUTED,
                  marginTop: 8 * scale,
                }}
              >
                {name.katakana}
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            fontSize: 28 * scale,
            marginTop: 40 * scale,
          }}
        >
          国・地域 × 時代 × 身分 × 性別
        </div>
        <div
          style={{ fontSize: 22 * scale, color: MUTED, marginTop: 12 * scale }}
        >
          小説・ゲームのキャラクターづくりに
        </div>
      </div>
    ),
    { width, height }
  );
}
