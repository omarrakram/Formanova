import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Audio } from "@remotion/media";
import { COLORS, FONTS } from "../../brand/tokens";
import { Logo } from "../../components/Logo";
import { SafeZoneGuide } from "../../components/SafeZoneGuide";
import { Grain } from "../../components/Texture";
import { EASE_IN_OUT, EASE_OUT, progress, seeded } from "../../lib/anim";
import { getImage } from "../../lib/products";
import data from "./year-in-review.json";

/**
 * "Formanova 2026 in review": a 24-second year-in-review Reel in the bold,
 * card-by-card style of streaming-app year recaps, drawn in Formanova's own
 * palette and antique motifs (scalloped plates, rosettes, arches). Every
 * number comes from year-in-review.json, which records how it was counted.
 * Cards change on the beat of the original 120 BPM score.
 */

export const YEAR_IN_REVIEW_FRAMES = 720;

type Piece = { id: string; image: number };

const C = {
  cobalt: "#1C3B8F",
  cobaltDeep: "#132A6B",
  oxblood: "#5B1626",
  emerald: "#0E4D3B",
  gold: COLORS.gold,
  goldSoft: COLORS.goldSoft,
  goldDeep: COLORS.goldDeep,
  cream: COLORS.ivoryText,
  ink: COLORS.ink,
  espresso: COLORS.espresso,
};

/** Card start frames; every boundary falls on a beat (15 frames at 120 BPM). */
const S = {
  intro: 0,
  web: 75,
  pieces: 150,
  countries: 240,
  porcelain: 345,
  sold: 435,
  jewel: 525,
  summary: 600,
  end: 720,
};

const FPS = 30;
const BEAT = 15;
const W = 1080;

const photo = (p: Piece) => staticFile(getImage(p.id, p.image).file);

/** 1 on every beat, decaying before the next: drives small "pumps". */
const beatPulse = (frame: number) => Math.exp(-((frame % BEAT) / BEAT) * 5);

const pop = (frame: number, at: number, damping = 11) =>
  spring({
    frame: frame - at,
    fps: FPS,
    config: { damping, stiffness: 170, mass: 0.7 },
  });

/* ------------------------------------------------------------------ */
/* Shapes                                                               */
/* ------------------------------------------------------------------ */

/** A closed outline whose radius varies with angle: plates, rosettes. */
const radialPath = (r: (a: number) => number, steps = 240) => {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const x = Math.cos(a) * r(a);
    const y = Math.sin(a) * r(a);
    d += `${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return `${d}Z`;
};

const Shape: React.FC<{
  kind: "plate" | "rosette" | "sparkle";
  x: number;
  y: number;
  size: number;
  rotate?: number;
  scale?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
}> = ({
  kind,
  x,
  y,
  size,
  rotate = 0,
  scale = 1,
  fill = "none",
  stroke = "none",
  strokeWidth = 0,
  opacity = 1,
}) => {
  const R = size / 2;
  const d =
    kind === "plate"
      ? radialPath((a) => R * (0.94 + 0.06 * Math.abs(Math.cos(a * 9))))
      : kind === "rosette"
        ? radialPath((a) => R * (0.55 + 0.45 * Math.abs(Math.cos(a * 4))))
        : radialPath(
            (a) => R * (0.3 + 0.7 * Math.pow(Math.abs(Math.cos(a * 2)), 4)),
          );
  return (
    <svg
      width={size + strokeWidth * 2}
      height={size + strokeWidth * 2}
      viewBox={`${-R - strokeWidth} ${-R - strokeWidth} ${size + strokeWidth * 2} ${size + strokeWidth * 2}`}
      style={{
        position: "absolute",
        left: x - R - strokeWidth,
        top: y - R - strokeWidth,
        transform: `rotate(${rotate}deg) scale(${scale})`,
        opacity,
        overflow: "visible",
      }}
    >
      <path d={d} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
      {kind === "plate" && stroke !== "none" ? (
        <circle
          r={R * 0.72}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth * 0.6}
        />
      ) : null}
    </svg>
  );
};

/** Rounded-top arch, the storefront's signature frame. */
const Arch: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  opacity?: number;
  outline?: number;
}> = ({ x, y, w, h, color, opacity = 1, outline = 0 }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
      height: h,
      borderRadius: `${w / 2}px ${w / 2}px 0 0`,
      background: outline ? "none" : color,
      border: outline ? `${outline}px solid ${color}` : "none",
      borderBottom: "none",
      opacity,
    }}
  />
);

/* ------------------------------------------------------------------ */
/* Type                                                                 */
/* ------------------------------------------------------------------ */

const Label: React.FC<{
  y: number;
  color: string;
  children: React.ReactNode;
  show: number;
  size?: number;
  spacing?: string;
}> = ({ y, color, children, show, size = 34, spacing = "0.32em" }) => (
  <div
    style={{
      position: "absolute",
      top: y,
      left: 80,
      right: 80,
      textAlign: "center",
      fontFamily: FONTS.body,
      fontWeight: 600,
      fontSize: size,
      letterSpacing: spacing,
      color,
      opacity: show,
      transform: `translateY(${(1 - show) * 16}px)`,
    }}
  >
    {children}
  </div>
);

const Ar: React.FC<{
  y: number;
  size: number;
  color: string;
  children: React.ReactNode;
  show?: number;
  weight?: number;
  style?: React.CSSProperties;
}> = ({ y, size, color, children, show = 1, weight = 700, style }) => (
  <div
    lang="ar"
    dir="rtl"
    style={{
      position: "absolute",
      top: y,
      left: 80,
      right: 80,
      textAlign: "center",
      fontFamily: FONTS.arabic,
      fontWeight: weight,
      fontSize: size,
      lineHeight: 1.25,
      color,
      opacity: show,
      transform: `translateY(${(1 - show) * 24}px)`,
      ...style,
    }}
  >
    {children}
  </div>
);

const Num: React.FC<{
  y: number;
  size: number;
  color: string;
  shadow?: string;
  children: React.ReactNode;
  scale?: number;
}> = ({ y, size, color, shadow, children, scale = 1 }) => (
  <div
    style={{
      position: "absolute",
      top: y,
      left: 0,
      width: W,
      textAlign: "center",
      fontFamily: FONTS.display,
      fontWeight: 900,
      fontSize: size,
      lineHeight: 1,
      color,
      textShadow: shadow ? `10px 10px 0 ${shadow}` : undefined,
      transform: `scale(${scale})`,
      fontVariantNumeric: "lining-nums",
    }}
  >
    {children}
  </div>
);

/* ------------------------------------------------------------------ */
/* Card wrapper: each card opens with a circular wipe in its colour.     */
/* ------------------------------------------------------------------ */

const Card: React.FC<{
  start: number;
  next: number;
  bg: string;
  origin: [number, number];
  children: React.ReactNode;
}> = ({ start, next, bg, origin, children }) => {
  const frame = useCurrentFrame();
  if (frame < start || frame > next + 12) return null;
  const r =
    start === 0
      ? 2400
      : interpolate(frame, [start, start + 11], [0, 2400], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_IN_OUT,
        });
  return (
    <AbsoluteFill
      style={{
        background: bg,
        clipPath: `circle(${r.toFixed(1)}px at ${origin[0]}px ${origin[1]}px)`,
        overflow: "hidden",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Cards                                                                */
/* ------------------------------------------------------------------ */

const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const digits = ["2", "0", "2", "6"];
  return (
    <Card start={S.intro} next={S.web} bg={C.cobalt} origin={[540, 960]}>
      <Shape
        kind="plate"
        x={540}
        y={840}
        size={860}
        rotate={f * 0.5}
        scale={0.6 + 0.4 * pop(f, 0, 14) + 0.02 * beatPulse(f)}
        stroke={C.gold}
        strokeWidth={6}
        opacity={0.55}
      />
      <Shape
        kind="rosette"
        x={930}
        y={340}
        size={240}
        rotate={-f * 1.2}
        fill={C.cream}
        opacity={0.12}
      />
      <Shape
        kind="rosette"
        x={150}
        y={1180}
        size={200}
        rotate={f * 1.1}
        fill={C.gold}
        opacity={0.16}
      />
      {[0, 1, 2].map((k) => (
        <Arch
          key={k}
          x={60 + k * 340}
          y={interpolate(f, [k * 4, 30 + k * 4], [1920, 1330 + k * 40], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT,
          })}
          w={280}
          h={700}
          color={C.cream}
          opacity={0.08}
        />
      ))}
      <Label y={300} color={C.gold} show={progress(f, 2, 14, EASE_OUT)}>
        FORMANOVA · 2026 IN REVIEW
      </Label>
      <Ar
        y={350}
        size={118}
        color={C.cream}
        show={progress(f, 4, 18, EASE_OUT)}
      >
        حصاد فورمانوفا
      </Ar>
      <div
        style={{
          position: "absolute",
          top: 600,
          left: 0,
          width: W,
          display: "flex",
          justifyContent: "center",
          gap: 4,
        }}
      >
        {digits.map((d, k) => {
          const s = pop(f, 10 + k * 5, 9);
          return (
            <span
              key={k}
              style={{
                fontFamily: FONTS.display,
                fontWeight: 900,
                fontSize: 330,
                lineHeight: 1,
                color: C.cream,
                textShadow: `10px 10px 0 ${C.gold}`,
                display: "inline-block",
                transform: `translateY(${(1 - s) * -160}px) scale(${0.6 + 0.4 * s + 0.03 * beatPulse(f)})`,
                opacity: Math.min(1, s * 1.6),
              }}
            >
              {d}
            </span>
          );
        })}
      </div>
      <Ar
        y={1040}
        size={70}
        color={C.gold}
        show={progress(f, 32, 46, EASE_OUT)}
      >
        سنتنا… في أرقام
      </Ar>
    </Card>
  );
};

const Website: React.FC = () => {
  const f = useCurrentFrame();
  const url = "formanovavintage.com";
  const typed = Math.round(
    interpolate(f, [S.web + 18, S.web + 46], [0, url.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const click = progress(f, S.web + 52, S.web + 66, EASE_OUT);
  const caret = Math.floor(f / 8) % 2 === 0 || typed < url.length;
  return (
    <Card start={S.web} next={S.pieces} bg={C.oxblood} origin={[900, 360]}>
      <Arch
        x={-120}
        y={560}
        w={420}
        h={1400}
        color={C.gold}
        outline={5}
        opacity={0.35}
      />
      <Arch
        x={780}
        y={720}
        w={420}
        h={1400}
        color={C.gold}
        outline={5}
        opacity={0.35}
      />
      <Shape
        kind="rosette"
        x={540}
        y={1500}
        size={520}
        rotate={f * 0.8}
        fill={C.gold}
        opacity={0.08}
      />
      <Label
        y={300}
        color={C.gold}
        show={progress(f, S.web + 6, S.web + 16, EASE_OUT)}
      >
        OUR FIRST YEAR ONLINE
      </Label>
      <Num
        y={380}
        size={230}
        color={C.cream}
        shadow={C.gold}
        scale={pop(f, S.web + 8, 10)}
      >
        2026
      </Num>
      <Ar
        y={640}
        size={104}
        color={C.cream}
        show={progress(f, S.web + 12, S.web + 26, EASE_OUT)}
      >
        أول سنة لموقعنا
      </Ar>
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 860,
          width: 860,
          height: 130,
          borderRadius: 65,
          background: C.cream,
          display: "flex",
          alignItems: "center",
          padding: "0 44px",
          boxSizing: "border-box",
          gap: 26,
          transform: `scale(${(0.85 + 0.15 * pop(f, S.web + 14, 12)) * (1 + 0.05 * (1 - click) * (click > 0 ? 1 : 0))})`,
          opacity: progress(f, S.web + 12, S.web + 20),
        }}
      >
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 17,
            background: C.gold,
            flex: "none",
          }}
        />
        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: 58,
            color: C.ink,
            letterSpacing: "0.01em",
            whiteSpace: "nowrap",
          }}
        >
          {url.slice(0, typed)}
          <span style={{ opacity: caret ? 1 : 0, color: C.oxblood }}>|</span>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 880 - 90 * click,
          top: 925 - 90 * click,
          width: 180 * click,
          height: 180 * click,
          borderRadius: "50%",
          border: `6px solid ${C.gold}`,
          opacity: click > 0 ? 1 - click : 0,
        }}
      />
      <Ar
        y={1060}
        size={54}
        color={C.gold}
        weight={600}
        show={progress(f, S.web + 46, S.web + 60, EASE_OUT)}
      >
        ومن يومها وإنتوا معانا
      </Ar>
    </Card>
  );
};

const Pieces: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(
    interpolate(f, [S.pieces + 6, S.pieces + 44], [0, data.stats.pieces], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    }),
  );
  const done = pop(f, S.pieces + 45, 9);
  const tiles = [...data.marquee, ...data.marquee] as Piece[];
  const T = 190;
  const gap = 16;
  const x0 = 110 - (f - S.pieces) * 5;
  return (
    <Card start={S.pieces} next={S.countries} bg={C.cream} origin={[180, 1500]}>
      <Shape
        kind="plate"
        x={540}
        y={650}
        size={760}
        rotate={-f * 0.4}
        stroke={C.cobalt}
        strokeWidth={5}
        opacity={0.14}
      />
      <Shape
        kind="rosette"
        x={960}
        y={330}
        size={160}
        rotate={f * 1.4}
        fill={C.oxblood}
        opacity={0.12}
      />
      <Label
        y={300}
        color={C.oxblood}
        show={progress(f, S.pieces + 6, S.pieces + 16, EASE_OUT)}
      >
        ONE-OF-A-KIND PIECES
      </Label>
      <div
        style={{
          position: "absolute",
          top: 390,
          left: 0,
          width: W,
          textAlign: "center",
          fontFamily: FONTS.display,
          fontWeight: 900,
          fontSize: 400,
          lineHeight: 1,
          color: C.cobalt,
          textShadow: `10px 10px 0 ${C.goldSoft}`,
          transform: `scale(${1 + 0.06 * done * (1 - progress(f, S.pieces + 45, S.pieces + 60))})`,
        }}
      >
        {n}
        <span style={{ fontSize: 220, color: C.oxblood, opacity: done }}>
          +
        </span>
      </div>
      <Ar
        y={800}
        size={110}
        color={C.cobalt}
        show={progress(f, S.pieces + 14, S.pieces + 28, EASE_OUT)}
      >
        قطعة فريدة
      </Ar>
      <Ar
        y={935}
        size={60}
        color={C.oxblood}
        weight={600}
        show={progress(f, S.pieces + 20, S.pieces + 34, EASE_OUT)}
      >
        عرضناها السنة دي
      </Ar>
      {tiles.map((p, k) => (
        <div
          key={k}
          style={{
            position: "absolute",
            top: 1048,
            left: x0 + k * (T + gap),
            width: T,
            height: T,
            borderRadius: 22,
            overflow: "hidden",
            boxShadow: "0 10px 24px rgba(23,11,2,0.18)",
            transform: `rotate(${(seeded(k + 7) - 0.5) * 6}deg)`,
          }}
        >
          <Img
            src={photo(p)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      ))}
    </Card>
  );
};

const Countries: React.FC = () => {
  const f = useCurrentFrame();
  const big = pop(f, S.countries + 6, 8);
  const top = pop(f, S.countries + 62, 11);
  return (
    <Card
      start={S.countries}
      next={S.porcelain}
      bg={C.emerald}
      origin={[540, 1800]}
    >
      <Shape
        kind="rosette"
        x={120}
        y={330}
        size={260}
        rotate={f * 1.0}
        fill={C.gold}
        opacity={0.14}
      />
      <Shape
        kind="rosette"
        x={980}
        y={1120}
        size={300}
        rotate={-f * 0.9}
        fill={C.gold}
        opacity={0.12}
      />
      <Shape
        kind="plate"
        x={540}
        y={560}
        size={620}
        rotate={f * 0.6}
        stroke={C.cream}
        strokeWidth={4}
        opacity={0.16}
      />
      <Label
        y={300}
        color={C.gold}
        show={progress(f, S.countries + 4, S.countries + 14, EASE_OUT)}
      >
        PIECES FROM
      </Label>
      <Num
        y={345}
        size={380}
        color={C.cream}
        shadow={C.gold}
        scale={0.4 + 0.6 * big}
      >
        {data.stats.countries}
      </Num>
      <Ar
        y={735}
        size={104}
        color={C.cream}
        show={progress(f, S.countries + 12, S.countries + 26, EASE_OUT)}
      >
        دولة
      </Ar>
      <div
        lang="ar"
        dir="rtl"
        style={{
          position: "absolute",
          top: 892,
          left: 90,
          right: 90,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 12,
        }}
      >
        {data.stats.countryList.map((c, k) => {
          const s = pop(f, S.countries + 22 + k * 3, 12);
          return (
            <div
              key={c}
              style={{
                fontFamily: FONTS.arabic,
                fontWeight: 600,
                fontSize: 38,
                color: k === 0 ? C.emerald : C.cream,
                background: k === 0 ? C.gold : "rgba(246,238,227,0.08)",
                border: `2px solid ${C.gold}`,
                borderRadius: 32,
                padding: "2px 22px 6px",
                transform: `scale(${s})`,
                opacity: Math.min(1, s * 1.5),
              }}
            >
              {c}
            </div>
          );
        })}
      </div>
      <div
        lang="ar"
        dir="rtl"
        style={{
          position: "absolute",
          top: 1128,
          left: 150,
          right: 150,
          height: 112,
          borderRadius: 56,
          background: C.gold,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 22,
          transform: `scale(${top})`,
          opacity: Math.min(1, top * 1.5),
        }}
      >
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: 44,
            overflow: "hidden",
            border: `3px solid ${C.emerald}`,
            flex: "none",
          }}
        >
          <Img
            src={photo(data.italy as Piece)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
        <div
          style={{
            fontFamily: FONTS.arabic,
            fontWeight: 700,
            fontSize: 50,
            color: C.emerald,
          }}
        >
          رقم 1: {data.stats.topCountry.ar} · {data.stats.topCountry.pieces} قطع
        </div>
      </div>
    </Card>
  );
};

const Porcelain: React.FC = () => {
  const f = useCurrentFrame();
  const rows = data.stats.topCategories;
  return (
    <Card start={S.porcelain} next={S.sold} bg={C.gold} origin={[960, 300]}>
      <Shape
        kind="plate"
        x={120}
        y={1260}
        size={640}
        rotate={f * 0.7}
        stroke={C.cobalt}
        strokeWidth={8}
        opacity={0.3}
      />
      <Shape
        kind="plate"
        x={1000}
        y={260}
        size={300}
        rotate={-f * 0.9}
        stroke={C.cobalt}
        strokeWidth={6}
        opacity={0.25}
      />
      <Shape
        kind="rosette"
        x={980}
        y={1180}
        size={180}
        rotate={f * 1.2}
        fill={C.oxblood}
        opacity={0.14}
      />
      <Label
        y={300}
        color={C.oxblood}
        show={progress(f, S.porcelain + 4, S.porcelain + 14, EASE_OUT)}
      >
        TOP CATEGORIES
      </Label>
      {rows.map((r, k) => {
        const s = pop(f, S.porcelain + 8 + k * 12, 12);
        const first = k === 0;
        const top = first ? 400 : 700 + (k - 1) * 190;
        return (
          <div
            key={r.en}
            lang="ar"
            dir="rtl"
            style={{
              position: "absolute",
              top,
              left: 90,
              right: 90,
              display: "flex",
              alignItems: "center",
              gap: 28,
              opacity: Math.min(1, s * 1.5),
              transform: `translateX(${(1 - s) * -80}px)`,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.display,
                fontWeight: 900,
                fontSize: first ? 190 : 130,
                lineHeight: 1,
                color: first ? C.oxblood : C.cobalt,
                width: first ? 150 : 110,
                textAlign: "center",
                flex: "none",
              }}
            >
              {k + 1}
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: FONTS.arabic,
                  fontWeight: 700,
                  fontSize: first ? 104 : 72,
                  lineHeight: 1.15,
                  color: first ? C.oxblood : C.cobalt,
                }}
              >
                {r.ar}
              </div>
              <div
                dir="ltr"
                style={{
                  fontFamily: FONTS.body,
                  fontWeight: 600,
                  fontSize: first ? 34 : 28,
                  letterSpacing: "0.24em",
                  color: first ? C.oxblood : C.cobalt,
                  textAlign: "right",
                  opacity: 0.8,
                }}
              >
                {r.en.toUpperCase()}
              </div>
            </div>
            {first ? (
              <div
                style={{
                  width: 230,
                  height: 230,
                  borderRadius: 115,
                  overflow: "hidden",
                  border: `6px solid ${C.oxblood}`,
                  flex: "none",
                  transform: `scale(${1 + 0.03 * beatPulse(f)})`,
                }}
              >
                <Img
                  src={photo(data.porcelain as Piece)}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            ) : null}
          </div>
        );
      })}
      <Ar
        y={1110}
        size={58}
        color={C.oxblood}
        weight={600}
        show={progress(f, S.porcelain + 44, S.porcelain + 58, EASE_OUT)}
      >
        البورسلين كان نجم السنة
      </Ar>
    </Card>
  );
};

const Sold: React.FC = () => {
  const f = useCurrentFrame();
  const tiles = data.sold as Piece[];
  const T = 150;
  const gap = 12;
  const cols = 5;
  const gridW = cols * T + (cols - 1) * gap;
  const left = (W - gridW) / 2;
  const n = Math.round(
    interpolate(f, [S.sold + 6, S.sold + 40], [0, data.stats.sold], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    }),
  );
  const plus = pop(f, S.sold + 41, 9);
  return (
    <Card start={S.sold} next={S.jewel} bg={C.cobaltDeep} origin={[540, 960]}>
      <Shape
        kind="plate"
        x={540}
        y={930}
        size={1000}
        rotate={f * 0.6}
        stroke={C.gold}
        strokeWidth={5}
        opacity={0.18}
      />
      <Shape
        kind="rosette"
        x={980}
        y={330}
        size={180}
        rotate={-f * 1.3}
        fill={C.gold}
        opacity={0.14}
      />
      <Label
        y={290}
        color={C.gold}
        show={progress(f, S.sold + 4, S.sold + 14, EASE_OUT)}
      >
        FOUND NEW HOMES
      </Label>
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: 340,
          left: 80,
          right: 80,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 30,
        }}
      >
        <div
          dir="ltr"
          style={{
            fontFamily: FONTS.display,
            fontWeight: 900,
            fontSize: 210,
            lineHeight: 1,
            color: C.cream,
            textShadow: `8px 8px 0 ${C.gold}`,
          }}
        >
          {n}
          <span style={{ fontSize: 130, color: C.gold, opacity: plus }}>+</span>
        </div>
        <div
          lang="ar"
          style={{
            fontFamily: FONTS.arabic,
            fontWeight: 700,
            fontSize: 66,
            lineHeight: 1.2,
            color: C.cream,
            opacity: progress(f, S.sold + 10, S.sold + 24, EASE_OUT),
          }}
        >
          قطعة لقت
          <br />
          بيت جديد
        </div>
      </div>
      {Array.from({ length: 20 }).map((_, k) => {
        const col = k % cols;
        const row = Math.floor(k / cols);
        // Fill right-to-left, the way an Arabic reader scans the wall.
        const x = left + (cols - 1 - col) * (T + gap);
        const drift = progress(f, S.sold, S.jewel + 12, EASE_IN_OUT);
        const y = 610 + row * (T + gap) - 6 * drift;
        const s = pop(f, S.sold + 8 + k * 2, 13);
        const rot = (seeded(k + 31) - 0.5) * 5;
        const style: React.CSSProperties = {
          position: "absolute",
          left: x,
          top: y,
          width: T,
          height: T,
          borderRadius: 18,
          overflow: "hidden",
          transform: `rotate(${rot + (col - 2) * 0.8 * drift}deg) scale(${s * (1 + 0.025 * drift)})`,
          opacity: Math.min(1, s * 1.6),
          boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
        };
        if (k < tiles.length) {
          return (
            <div key={k} style={style}>
              <Img
                src={photo(tiles[k])}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          );
        }
        return (
          <div
            key={k}
            lang="ar"
            dir="rtl"
            style={{
              ...style,
              background: C.gold,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONTS.arabic,
              fontWeight: 700,
              fontSize: 36,
              color: C.cobaltDeep,
            }}
          >
            وكمان…
          </div>
        );
      })}
    </Card>
  );
};

const Jewel: React.FC = () => {
  const f = useCurrentFrame();
  const reveal = progress(f, S.jewel + 6, S.jewel + 24, EASE_OUT);
  const zoom = 1.08 - 0.08 * progress(f, S.jewel, S.summary, EASE_OUT);
  const sparkles = [
    [190, 560, 70],
    [905, 640, 54],
    [150, 980, 48],
    [930, 1010, 66],
    [540, 470, 40],
  ];
  return (
    <Card start={S.jewel} next={S.summary} bg={C.espresso} origin={[540, 760]}>
      <Shape
        kind="plate"
        x={540}
        y={780}
        size={900}
        rotate={f * 0.3}
        stroke={C.goldDeep}
        strokeWidth={4}
        opacity={0.35}
      />
      <Label
        y={290}
        color={C.gold}
        show={progress(f, S.jewel + 4, S.jewel + 14, EASE_OUT)}
      >
        PIECE OF THE YEAR
      </Label>
      <Ar
        y={335}
        size={104}
        color={C.gold}
        show={progress(f, S.jewel + 6, S.jewel + 20, EASE_OUT)}
      >
        جوهرة السنة
      </Ar>
      <div
        style={{
          position: "absolute",
          left: 210,
          top: 500,
          width: 660,
          height: 560,
          borderRadius: "330px 330px 24px 24px",
          overflow: "hidden",
          border: `6px solid ${C.gold}`,
          boxSizing: "border-box",
          clipPath: `inset(${(1 - reveal) * 100}% 0 0 0 round 330px 330px 24px 24px)`,
        }}
      >
        <Img
          src={photo(data.jewel as Piece)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 55%",
            transform: `scale(${zoom})`,
          }}
        />
      </div>
      {sparkles.map(([x, y, s], k) => {
        const tw = Math.max(
          0,
          Math.sin(((f - S.jewel) / 9 + k * 1.7) * Math.PI),
        );
        return (
          <Shape
            key={k}
            kind="sparkle"
            x={x}
            y={y}
            size={s}
            rotate={(f - S.jewel) * 2}
            scale={0.4 + 0.6 * tw}
            fill={C.gold}
            opacity={reveal * (0.35 + 0.65 * tw)}
          />
        );
      })}
      <Ar
        y={1085}
        size={54}
        color={C.cream}
        weight={600}
        show={progress(f, S.jewel + 22, S.jewel + 36, EASE_OUT)}
      >
        جردينة مطلية بماء الذهب عيار 24
      </Ar>
      <Label
        y={1172}
        size={28}
        spacing="0.22em"
        color={C.goldSoft}
        show={progress(f, S.jewel + 28, S.jewel + 40, EASE_OUT)}
      >
        LARGE JARDINIÈRE · 24K GOLD-PLATED
      </Label>
    </Card>
  );
};

const Summary: React.FC = () => {
  const f = useCurrentFrame();
  const tiles = [
    {
      big: `${data.stats.pieces}+`,
      ar: "قطعة فريدة",
      bg: C.cream,
      fg: C.cobalt,
    },
    { big: `${data.stats.countries}`, ar: "دولة", bg: C.emerald, fg: C.cream },
    {
      big: `${data.stats.sold}+`,
      ar: "لقت بيت جديد",
      bg: C.oxblood,
      fg: C.gold,
    },
    { big: "#1", ar: "البورسلين", bg: C.gold, fg: C.oxblood },
  ];
  return (
    <Card start={S.summary} next={S.end} bg={C.espresso} origin={[540, 1200]}>
      <Shape
        kind="rosette"
        x={110}
        y={320}
        size={190}
        rotate={f * 1.0}
        fill={C.gold}
        opacity={0.12}
      />
      <Shape
        kind="rosette"
        x={975}
        y={1180}
        size={210}
        rotate={-f * 1.0}
        fill={C.gold}
        opacity={0.12}
      />
      <div
        style={{
          position: "absolute",
          top: 292,
          left: (W - 480) / 2,
          opacity: progress(f, S.summary + 4, S.summary + 16),
        }}
      >
        <Logo
          width={480}
          reveal={progress(f, S.summary + 4, S.summary + 26, EASE_OUT)}
        />
      </div>
      <Ar
        y={455}
        size={62}
        color={C.cream}
        show={progress(f, S.summary + 10, S.summary + 22, EASE_OUT)}
      >
        حصاد 2026
      </Ar>
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: 560,
          left: 108,
          width: 864,
          display: "flex",
          flexWrap: "wrap",
          gap: 24,
        }}
      >
        {tiles.map((t, k) => {
          const s = pop(f, S.summary + 8 + k * 4, 12);
          return (
            <div
              key={t.ar}
              style={{
                width: 420,
                height: 250,
                borderRadius: 28,
                background: t.bg,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                transform: `scale(${s})`,
                opacity: Math.min(1, s * 1.5),
              }}
            >
              <div
                dir="ltr"
                style={{
                  fontFamily: FONTS.display,
                  fontWeight: 900,
                  fontSize: 130,
                  lineHeight: 1,
                  color: t.fg,
                }}
              >
                {t.big}
              </div>
              <div
                lang="ar"
                style={{
                  fontFamily: FONTS.arabic,
                  fontWeight: 700,
                  fontSize: 46,
                  lineHeight: 1.3,
                  color: t.fg,
                }}
              >
                {t.ar}
              </div>
            </div>
          );
        })}
      </div>
      <Ar
        y={1105}
        size={54}
        color={C.cream}
        show={progress(f, S.summary + 26, S.summary + 40, EASE_OUT)}
      >
        شكراً إنكم كنتوا معانا في 2026
      </Ar>
      <div
        style={{
          position: "absolute",
          top: 1188,
          left: 0,
          width: W,
          textAlign: "center",
          fontFamily: FONTS.body,
          fontWeight: 600,
          fontSize: 42,
          letterSpacing: "0.06em",
          color: C.gold,
          opacity: progress(f, S.summary + 32, S.summary + 44, EASE_OUT),
        }}
      >
        formanovavintage.com
      </div>
    </Card>
  );
};

export type YearInReviewProps = {
  audio?: boolean;
  showSafeZones?: boolean;
};

export const YearInReview: React.FC<YearInReviewProps> = ({
  audio = true,
  showSafeZones = false,
}) => (
  <AbsoluteFill style={{ background: C.espresso }}>
    <Intro />
    <Website />
    <Pieces />
    <Countries />
    <Porcelain />
    <Sold />
    <Jewel />
    <Summary />
    <Grain opacity={0.05} />
    {audio ? <Audio src={staticFile("audio/yir-2026-score.wav")} /> : null}
    {showSafeZones ? <SafeZoneGuide /> : null}
  </AbsoluteFill>
);
