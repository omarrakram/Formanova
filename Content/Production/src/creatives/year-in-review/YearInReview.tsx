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
 * "Formanova 2026 in review": a 36-second year-in-review Reel in the bold,
 * card-by-card style of streaming-app year recaps, set entirely in the
 * Formanova palette (brand guidelines, section 3) with antique motifs
 * (scalloped plates, rosettes, arches). Every number comes from
 * year-in-review.json; how each was counted is recorded in
 * src/data/campaigns/2026-12-year-in-review.json. The card timeline is
 * shared with the score (scripts/synth-score.mjs), so every card change
 * lands on a beat of the original 120 BPM music, and each card holds for
 * 4 to 6 seconds so its header can be read.
 */

/** Brand palette only (Content/Brand/brand-guidelines.md, section 3). */
const C = {
  ink: COLORS.ink,
  espresso: COLORS.espresso,
  walnut: COLORS.walnut,
  copper: COLORS.copper,
  gold: COLORS.gold,
  antique: COLORS.goldDeep,
  cream: COLORS.cream,
  parchment: COLORS.parchment,
  peach: COLORS.peach,
};

const S = data.timeline;
export const YEAR_IN_REVIEW_FRAMES = S.end;

type Piece = { id: string; image: number };

const FPS = 30;
const BEAT = 15;
const W = 1080;
const stats = data.stats;

const photo = (p: Piece) => staticFile(getImage(p.id, p.image).file);

/** 1 on every beat, decaying before the next: drives small "pumps". */
const beatPulse = (frame: number) => Math.exp(-((frame % BEAT) / BEAT) * 5);

/** A slow, continuous swell so a held card never sits perfectly still. */
const breathe = (frame: number, start: number) =>
  1 + 0.012 * Math.sin(((frame - start) / FPS) * Math.PI * 0.9);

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
  const box = size + strokeWidth * 2;
  return (
    <svg
      width={box}
      height={box}
      viewBox={`${-R - strokeWidth} ${-R - strokeWidth} ${box} ${box}`}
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

/** Small spaced capitals above each card's headline. */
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

/** Centred headline line in Playfair Display (italic by default). */
const Line: React.FC<{
  y: number;
  size: number;
  color: string;
  children: React.ReactNode;
  show?: number;
  italic?: boolean;
  weight?: number;
  font?: "display" | "body";
}> = ({
  y,
  size,
  color,
  children,
  show = 1,
  italic = true,
  weight = 600,
  font = "display",
}) => (
  <div
    style={{
      position: "absolute",
      top: y,
      left: 80,
      right: 80,
      textAlign: "center",
      fontFamily: font === "display" ? FONTS.display : FONTS.body,
      fontStyle: italic ? "italic" : "normal",
      fontWeight: weight,
      fontSize: size,
      lineHeight: 1.15,
      color,
      opacity: show,
      transform: `translateY(${(1 - show) * 24}px)`,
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

/** Counts up from 0 to `to` between two frames. */
const count = (frame: number, from: number, until: number, to: number) =>
  Math.round(
    interpolate(frame, [from, until], [0, to], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    }),
  );

/* ------------------------------------------------------------------ */
/* Cards                                                                */
/* ------------------------------------------------------------------ */

/** 1 · Espresso ground, cream numerals with a gold offset. */
const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const digits = ["2", "0", "2", "6"];
  return (
    <Card start={S.intro} next={S.web} bg={C.espresso} origin={[540, 960]}>
      <Shape
        kind="plate"
        x={540}
        y={840}
        size={860}
        rotate={f * 0.5}
        scale={0.6 + 0.4 * pop(f, 0, 14) + 0.02 * beatPulse(f)}
        stroke={C.gold}
        strokeWidth={6}
        opacity={0.5}
      />
      <Shape
        kind="rosette"
        x={930}
        y={340}
        size={240}
        rotate={-f * 1.2}
        fill={C.copper}
        opacity={0.22}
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
          color={C.walnut}
          opacity={0.45}
        />
      ))}
      <Label y={300} color={C.gold} show={progress(f, 2, 14, EASE_OUT)}>
        FORMANOVA · 2026 IN REVIEW
      </Label>
      <Line
        y={360}
        size={104}
        color={C.cream}
        show={progress(f, 4, 18, EASE_OUT)}
      >
        The Year in Pieces
      </Line>
      <div
        style={{
          position: "absolute",
          top: 600,
          left: 0,
          width: W,
          display: "flex",
          justifyContent: "center",
          gap: 4,
          transform: `scale(${breathe(f, S.intro)})`,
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
      <Line
        y={1050}
        size={60}
        color={C.gold}
        show={progress(f, 32, 46, EASE_OUT)}
        font="body"
      >
        our first year, in numbers
      </Line>
    </Card>
  );
};

/** 2 · Walnut ground, the storefront's button colour. */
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
    <Card start={S.web} next={S.pieces} bg={C.walnut} origin={[900, 360]}>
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
        fill={C.copper}
        opacity={0.18}
      />
      <Label
        y={300}
        color={C.gold}
        show={progress(f, S.web + 6, S.web + 16, EASE_OUT)}
      >
        WHERE IT ALL STARTED
      </Label>
      <Num
        y={380}
        size={230}
        color={C.cream}
        shadow={C.gold}
        scale={pop(f, S.web + 8, 10) * breathe(f, S.web)}
      >
        2026
      </Num>
      <Line
        y={650}
        size={92}
        color={C.cream}
        show={progress(f, S.web + 12, S.web + 26, EASE_OUT)}
      >
        Our first year online
      </Line>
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
            background: C.copper,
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
          <span style={{ opacity: caret ? 1 : 0, color: C.walnut }}>|</span>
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
      <Line
        y={1065}
        size={52}
        color={C.gold}
        show={progress(f, S.web + 46, S.web + 60, EASE_OUT)}
        font="body"
      >
        …and you&rsquo;ve been with us ever since.
      </Line>
    </Card>
  );
};

/** 3 · Cream ground (the storefront surface), walnut type. */
const Pieces: React.FC = () => {
  const f = useCurrentFrame();
  const n = count(f, S.pieces + 6, S.pieces + 44, stats.pieces);
  const done = pop(f, S.pieces + 45, 9);
  const tiles = [...data.marquee, ...data.marquee] as Piece[];
  const T = 190;
  const gap = 16;
  const x0 = 110 - (f - S.pieces) * 4;
  return (
    <Card start={S.pieces} next={S.countries} bg={C.cream} origin={[180, 1500]}>
      <Shape
        kind="plate"
        x={540}
        y={650}
        size={760}
        rotate={-f * 0.4}
        stroke={C.antique}
        strokeWidth={5}
        opacity={0.4}
      />
      <Shape
        kind="rosette"
        x={960}
        y={330}
        size={160}
        rotate={f * 1.4}
        fill={C.copper}
        opacity={0.3}
      />
      <Label
        y={300}
        color={C.walnut}
        show={progress(f, S.pieces + 6, S.pieces + 16, EASE_OUT)}
      >
        IN OUR FIRST YEAR
      </Label>
      <Num
        y={390}
        size={380}
        color={C.walnut}
        shadow={C.gold}
        scale={
          (1 + 0.06 * done * (1 - progress(f, S.pieces + 45, S.pieces + 60))) *
          breathe(f, S.pieces)
        }
      >
        {n}
      </Num>
      <Line
        y={790}
        size={104}
        color={C.walnut}
        show={progress(f, S.pieces + 14, S.pieces + 28, EASE_OUT)}
      >
        pieces listed
      </Line>
      <Line
        y={925}
        size={54}
        color={C.espresso}
        show={progress(f, S.pieces + 20, S.pieces + 34, EASE_OUT)}
        font="body"
      >
        from Murano glass to Sèvres porcelain
      </Line>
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
            border: `3px solid ${C.gold}`,
            boxSizing: "border-box",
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

/** 4 · Ink ground, wordmark-gold numerals. */
const Countries: React.FC = () => {
  const f = useCurrentFrame();
  const big = pop(f, S.countries + 6, 8);
  const top = pop(f, S.countries + 66, 11);
  return (
    <Card
      start={S.countries}
      next={S.categories}
      bg={C.ink}
      origin={[540, 1800]}
    >
      <Shape
        kind="rosette"
        x={120}
        y={330}
        size={260}
        rotate={f * 1.0}
        fill={C.copper}
        opacity={0.2}
      />
      <Shape
        kind="rosette"
        x={980}
        y={1120}
        size={300}
        rotate={-f * 0.9}
        fill={C.walnut}
        opacity={0.6}
      />
      <Shape
        kind="plate"
        x={540}
        y={560}
        size={620}
        rotate={f * 0.6}
        stroke={C.antique}
        strokeWidth={4}
        opacity={0.45}
      />
      <Label
        y={300}
        color={C.parchment}
        show={progress(f, S.countries + 4, S.countries + 14, EASE_OUT)}
      >
        PIECES FROM
      </Label>
      <Num
        y={345}
        size={380}
        color={C.gold}
        shadow={C.walnut}
        scale={(0.4 + 0.6 * big) * breathe(f, S.countries)}
      >
        {stats.countries}
      </Num>
      <Line
        y={725}
        size={104}
        color={C.cream}
        show={progress(f, S.countries + 12, S.countries + 26, EASE_OUT)}
      >
        countries
      </Line>
      <div
        style={{
          position: "absolute",
          top: 885,
          left: 90,
          right: 90,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 10,
        }}
      >
        {stats.countryList.map((c, k) => {
          const s = pop(f, S.countries + 20 + k * 3, 12);
          return (
            <div
              key={c}
              style={{
                fontFamily: FONTS.body,
                fontWeight: 600,
                fontSize: 34,
                color: k === 0 ? C.ink : C.cream,
                background: k === 0 ? C.gold : "rgba(93,43,9,0.55)",
                border: `2px solid ${C.antique}`,
                borderRadius: 30,
                padding: "4px 22px 6px",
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
            border: `3px solid ${C.walnut}`,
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
            fontFamily: FONTS.display,
            fontWeight: 700,
            fontSize: 50,
            color: C.ink,
          }}
        >
          #1 {stats.topCountry.name}
          <span
            style={{ fontFamily: FONTS.body, fontWeight: 600, fontSize: 40 }}
          >
            {" "}
            · {stats.topCountry.pieces} pieces
          </span>
        </div>
      </div>
    </Card>
  );
};

/** 5 · Peach ground, walnut and espresso type. */
const Categories: React.FC = () => {
  const f = useCurrentFrame();
  const rows = stats.topCategories;
  return (
    <Card start={S.categories} next={S.sold} bg={C.peach} origin={[960, 300]}>
      <Shape
        kind="plate"
        x={40}
        y={1470}
        size={640}
        rotate={f * 0.7}
        stroke={C.walnut}
        strokeWidth={8}
        opacity={0.25}
      />
      <Shape
        kind="plate"
        x={1000}
        y={260}
        size={300}
        rotate={-f * 0.9}
        stroke={C.antique}
        strokeWidth={6}
        opacity={0.5}
      />
      <Shape
        kind="rosette"
        x={980}
        y={1180}
        size={180}
        rotate={f * 1.2}
        fill={C.copper}
        opacity={0.35}
      />
      <Label
        y={300}
        color={C.walnut}
        show={progress(f, S.categories + 4, S.categories + 14, EASE_OUT)}
      >
        TOP CATEGORIES
      </Label>
      {rows.map((r, k) => {
        const s = pop(f, S.categories + 8 + k * 12, 12);
        const first = k === 0;
        const top = first ? 400 : 700 + (k - 1) * 175;
        const color = first ? C.walnut : C.espresso;
        return (
          <div
            key={r.name}
            style={{
              position: "absolute",
              top,
              left: 90,
              right: 90,
              display: "flex",
              alignItems: "center",
              gap: 30,
              opacity: Math.min(1, s * 1.5),
              transform: `translateX(${(1 - s) * 80}px)`,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.display,
                fontWeight: 900,
                fontSize: first ? 190 : 130,
                lineHeight: 1,
                color: C.walnut,
                width: first ? 130 : 110,
                textAlign: "center",
                flex: "none",
              }}
            >
              {k + 1}
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontStyle: "italic",
                  fontWeight: 700,
                  fontSize: first ? 100 : 74,
                  lineHeight: 1.05,
                  color,
                }}
              >
                {r.name}
              </div>
              <div
                style={{
                  fontFamily: FONTS.body,
                  fontWeight: 600,
                  fontSize: first ? 36 : 30,
                  letterSpacing: "0.2em",
                  color,
                  opacity: 0.85,
                }}
              >
                {r.pieces} PIECES
              </div>
            </div>
            {first ? (
              <div
                style={{
                  width: 230,
                  height: 230,
                  borderRadius: 115,
                  overflow: "hidden",
                  border: `6px solid ${C.walnut}`,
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
      <Line
        y={1080}
        size={52}
        color={C.walnut}
        show={progress(f, S.categories + 44, S.categories + 58, EASE_OUT)}
      >
        Favourite style: {stats.topStyle.name}
      </Line>
      <Label
        y={1160}
        color={C.espresso}
        size={30}
        spacing="0.24em"
        show={progress(f, S.categories + 50, S.categories + 62, EASE_OUT)}
      >
        {stats.topStyle.pieces} PIECES
      </Label>
    </Card>
  );
};

/** 6 · Copper ground (the brand's sparing accent), ink type. */
const Sold: React.FC = () => {
  const f = useCurrentFrame();
  const tiles = data.sold as Piece[];
  const T = 146;
  const gap = 12;
  const cols = 5;
  const gridW = cols * T + (cols - 1) * gap;
  const left = (W - gridW) / 2;
  const n = count(f, S.sold + 6, S.sold + 40, stats.sold);
  const more = stats.sold - tiles.length;
  const drift = progress(f, S.sold, S.jewel + 12, EASE_IN_OUT);
  return (
    <Card start={S.sold} next={S.jewel} bg={C.copper} origin={[540, 960]}>
      <Shape
        kind="plate"
        x={540}
        y={930}
        size={1000}
        rotate={f * 0.6}
        stroke={C.walnut}
        strokeWidth={5}
        opacity={0.3}
      />
      <Shape
        kind="rosette"
        x={980}
        y={330}
        size={180}
        rotate={-f * 1.3}
        fill={C.gold}
        opacity={0.4}
      />
      <Label
        y={290}
        color={C.ink}
        show={progress(f, S.sold + 4, S.sold + 14, EASE_OUT)}
      >
        FOUND NEW HOMES
      </Label>
      <div
        style={{
          position: "absolute",
          top: 335,
          left: 80,
          right: 80,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 30,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.display,
            fontWeight: 900,
            fontSize: 200,
            lineHeight: 1,
            color: C.ink,
            textShadow: `8px 8px 0 ${C.cream}`,
          }}
        >
          {n}
        </div>
        <div
          style={{
            fontFamily: FONTS.display,
            fontStyle: "italic",
            fontWeight: 600,
            fontSize: 58,
            lineHeight: 1.1,
            color: C.ink,
            opacity: progress(f, S.sold + 10, S.sold + 24, EASE_OUT),
          }}
        >
          pieces found
          <br />
          new homes
        </div>
      </div>
      <Line
        y={548}
        size={44}
        color={C.espresso}
        show={progress(f, S.sold + 40, S.sold + 54, EASE_OUT)}
        font="body"
      >
        that&rsquo;s {stats.soldShare}
      </Line>
      {Array.from({ length: 20 }).map((_, k) => {
        const col = k % cols;
        const row = Math.floor(k / cols);
        const x = left + col * (T + gap);
        const y = 618 + row * (T + gap) - 6 * drift;
        const s = pop(f, S.sold + 8 + k * 2, 13);
        const rot = (seeded(k + 31) - 0.5) * 5 + (col - 2) * 0.8 * drift;
        const style: React.CSSProperties = {
          position: "absolute",
          left: x,
          top: y,
          width: T,
          height: T,
          borderRadius: 18,
          overflow: "hidden",
          border: `3px solid ${C.cream}`,
          boxSizing: "border-box",
          transform: `rotate(${rot}deg) scale(${s * (1 + 0.025 * drift)})`,
          opacity: Math.min(1, s * 1.6),
          boxShadow: "0 8px 20px rgba(23,11,2,0.35)",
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
            style={{
              ...style,
              background: C.ink,
              border: `3px solid ${C.gold}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              color: C.gold,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.display,
                fontWeight: 900,
                fontSize: 42,
                lineHeight: 1,
              }}
            >
              +{more}
            </div>
            <div
              style={{
                fontFamily: FONTS.body,
                fontWeight: 700,
                fontSize: 24,
                letterSpacing: "0.18em",
              }}
            >
              MORE
            </div>
          </div>
        );
      })}
    </Card>
  );
};

/** 7 · Espresso ground, the jardinière in a gold arch. */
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
        stroke={C.antique}
        strokeWidth={4}
        opacity={0.45}
      />
      <Label
        y={290}
        color={C.gold}
        show={progress(f, S.jewel + 4, S.jewel + 14, EASE_OUT)}
      >
        PIECE OF THE YEAR
      </Label>
      <Line
        y={345}
        size={92}
        color={C.gold}
        show={progress(f, S.jewel + 6, S.jewel + 20, EASE_OUT)}
      >
        Our crown jewel
      </Line>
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
      <Line
        y={1080}
        size={62}
        color={C.cream}
        show={progress(f, S.jewel + 22, S.jewel + 36, EASE_OUT)}
      >
        The Large Jardinière
      </Line>
      <Label
        y={1172}
        size={28}
        spacing="0.22em"
        color={C.gold}
        show={progress(f, S.jewel + 28, S.jewel + 40, EASE_OUT)}
      >
        24K GOLD-PLATED · STAMPED
      </Label>
    </Card>
  );
};

/** 8 · Ink ground, so the gold wordmark sits on dark as the guidelines ask. */
const Summary: React.FC = () => {
  const f = useCurrentFrame();
  const tiles = [
    { big: `${stats.pieces}`, label: "pieces", bg: C.cream, fg: C.walnut },
    {
      big: `${stats.countries}`,
      label: "countries",
      bg: C.walnut,
      fg: C.cream,
    },
    {
      big: `${stats.sold}`,
      label: "found new homes",
      bg: C.gold,
      fg: C.ink,
    },
    {
      big: "#1",
      label: stats.topCategories[0].name.toLowerCase(),
      bg: C.peach,
      fg: C.walnut,
    },
  ];
  return (
    <Card start={S.summary} next={S.end} bg={C.ink} origin={[540, 1200]}>
      <Shape
        kind="rosette"
        x={110}
        y={320}
        size={190}
        rotate={f * 1.0}
        fill={C.copper}
        opacity={0.22}
      />
      <Shape
        kind="rosette"
        x={975}
        y={1180}
        size={210}
        rotate={-f * 1.0}
        fill={C.gold}
        opacity={0.14}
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
      <Line
        y={455}
        size={60}
        color={C.cream}
        show={progress(f, S.summary + 10, S.summary + 22, EASE_OUT)}
      >
        2026 in pieces
      </Line>
      <div
        style={{
          position: "absolute",
          top: 560,
          left: 108,
          width: 864,
          display: "flex",
          flexWrap: "wrap",
          gap: 24,
          transform: `scale(${breathe(f, S.summary)})`,
        }}
      >
        {tiles.map((t, k) => {
          const s = pop(f, S.summary + 8 + k * 4, 12);
          return (
            <div
              key={t.label}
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
                style={{
                  fontFamily: FONTS.display,
                  fontStyle: "italic",
                  fontWeight: 600,
                  fontSize: 42,
                  lineHeight: 1.3,
                  color: t.fg,
                }}
              >
                {t.label}
              </div>
            </div>
          );
        })}
      </div>
      <Line
        y={1108}
        size={46}
        color={C.cream}
        show={progress(f, S.summary + 26, S.summary + 40, EASE_OUT)}
      >
        Thank you for being part of our first year.
      </Line>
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
    <Categories />
    <Sold />
    <Jewel />
    <Summary />
    <Grain opacity={0.05} />
    {audio ? <Audio src={staticFile("audio/yir-2026-score.wav")} /> : null}
    {showSafeZones ? <SafeZoneGuide /> : null}
  </AbsoluteFill>
);
