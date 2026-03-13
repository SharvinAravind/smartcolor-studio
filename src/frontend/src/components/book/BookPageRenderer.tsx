import type { BookPage, GeneratedBook } from "../../utils/bookGenerator";

interface Props {
  page: BookPage;
  metadata: GeneratedBook["metadata"];
  isForPrint?: boolean;
}

// ─── Illustration Components ───────────────────────────────────────────────────

function LionIllustration({ thickness }: { thickness: number }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 320 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Lion illustration for coloring"
    >
      <ellipse
        cx="160"
        cy="130"
        rx="88"
        ry="82"
        stroke="#1a1a1a"
        strokeWidth={thickness + 1}
        fill="white"
      />
      {[
        0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270,
        292.5, 315, 337.5,
      ].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={`mane-${deg}`}
            x1={160 + 62 * Math.cos(rad)}
            y1={130 + 58 * Math.sin(rad)}
            x2={160 + 82 * Math.cos(rad)}
            y2={130 + 76 * Math.sin(rad)}
            stroke="#1a1a1a"
            strokeWidth={thickness * 0.8}
            strokeLinecap="round"
          />
        );
      })}
      <ellipse
        cx="160"
        cy="128"
        rx="60"
        ry="58"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <ellipse
        cx="108"
        cy="80"
        rx="16"
        ry="14"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <ellipse
        cx="212"
        cy="80"
        rx="16"
        ry="14"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <ellipse
        cx="108"
        cy="80"
        rx="9"
        ry="8"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="white"
      />
      <ellipse
        cx="212"
        cy="80"
        rx="9"
        ry="8"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="white"
      />
      <ellipse
        cx="138"
        cy="112"
        rx="14"
        ry="16"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <ellipse
        cx="182"
        cy="112"
        rx="14"
        ry="16"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <ellipse cx="138" cy="114" rx="7" ry="9" fill="#1a1a1a" />
      <ellipse cx="182" cy="114" rx="7" ry="9" fill="#1a1a1a" />
      <circle cx="142" cy="110" r="3" fill="white" />
      <circle cx="186" cy="110" r="3" fill="white" />
      <path
        d="M151 140 Q160 148 169 140 Q165 132 160 130 Q155 132 151 140 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <path
        d="M160 148 Q150 158 142 155"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M160 148 Q170 158 178 155"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="none"
        strokeLinecap="round"
      />
      <line
        x1="95"
        y1="142"
        x2="145"
        y2="145"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        strokeLinecap="round"
      />
      <line
        x1="93"
        y1="150"
        x2="145"
        y2="150"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        strokeLinecap="round"
      />
      <line
        x1="175"
        y1="145"
        x2="225"
        y2="142"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        strokeLinecap="round"
      />
      <line
        x1="175"
        y1="150"
        x2="227"
        y2="150"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        strokeLinecap="round"
      />
      <ellipse
        cx="160"
        cy="270"
        rx="72"
        ry="62"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <path
        d="M118 182 L105 230"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        strokeLinecap="round"
      />
      <path
        d="M202 182 L215 230"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        strokeLinecap="round"
      />
      <ellipse
        cx="160"
        cy="278"
        rx="38"
        ry="32"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
      />
      <ellipse
        cx="112"
        cy="325"
        rx="26"
        ry="15"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <ellipse
        cx="208"
        cy="325"
        rx="26"
        ry="15"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      {[100, 111, 122].map((x) => (
        <ellipse
          key={`lpaw-${x}`}
          cx={x}
          cy={334}
          rx={5}
          ry={4}
          stroke="#1a1a1a"
          strokeWidth={thickness * 0.6}
          fill="white"
        />
      ))}
      {[196, 207, 218].map((x) => (
        <ellipse
          key={`rpaw-${x}`}
          cx={x}
          cy={334}
          rx={5}
          ry={4}
          stroke="#1a1a1a"
          strokeWidth={thickness * 0.6}
          fill="white"
        />
      ))}
      <path
        d="M232 300 Q280 265 275 230 Q270 200 258 210"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="none"
        strokeLinecap="round"
      />
      <ellipse
        cx="278"
        cy="228"
        rx="14"
        ry="18"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
    </svg>
  );
}

function ElephantIllustration({ thickness }: { thickness: number }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 320 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Elephant illustration for coloring"
    >
      <ellipse
        cx="165"
        cy="240"
        rx="100"
        ry="85"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <ellipse
        cx="155"
        cy="130"
        rx="70"
        ry="65"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <ellipse
        cx="72"
        cy="128"
        rx="52"
        ry="60"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <ellipse
        cx="75"
        cy="128"
        rx="38"
        ry="46"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.7}
        fill="white"
      />
      <ellipse
        cx="226"
        cy="110"
        rx="36"
        ry="42"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle
        cx="130"
        cy="110"
        r="12"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle cx="130" cy="111" r="7" fill="#1a1a1a" />
      <circle cx="133" cy="108" r="3" fill="white" />
      <circle
        cx="182"
        cy="108"
        r="10"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle cx="182" cy="109" r="5" fill="#1a1a1a" />
      <path
        d="M135 185 Q115 210 105 240 Q98 265 112 285 Q120 295 125 285 Q118 268 128 248 Q140 225 155 200"
        stroke="#1a1a1a"
        strokeWidth={thickness + 2}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M117 230 Q122 228 127 232"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M112 248 Q117 246 122 250"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M140 175 Q125 195 115 205 Q108 212 112 220 Q118 226 126 218 Q136 206 148 188"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="none"
        strokeLinecap="round"
      />
      <rect
        x="80"
        y="300"
        width="42"
        height="38"
        rx="12"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <rect
        x="135"
        y="305"
        width="42"
        height="33"
        rx="12"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <rect
        x="190"
        y="300"
        width="42"
        height="38"
        rx="12"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      {[85, 95, 105].map((x) => (
        <ellipse
          key={`t1-${x}`}
          cx={x}
          cy={337}
          rx={5}
          ry={3}
          stroke="#1a1a1a"
          strokeWidth={thickness * 0.6}
          fill="white"
        />
      ))}
      {[140, 150, 160].map((x) => (
        <ellipse
          key={`t2-${x}`}
          cx={x}
          cy={337}
          rx={5}
          ry={3}
          stroke="#1a1a1a"
          strokeWidth={thickness * 0.6}
          fill="white"
        />
      ))}
      {[195, 205, 215].map((x) => (
        <ellipse
          key={`t3-${x}`}
          cx={x}
          cy={337}
          rx={5}
          ry={3}
          stroke="#1a1a1a"
          strokeWidth={thickness * 0.6}
          fill="white"
        />
      ))}
      <path
        d="M265 250 Q295 240 300 225 Q305 212 295 208"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="none"
        strokeLinecap="round"
      />
      <ellipse
        cx="293"
        cy="206"
        rx="8"
        ry="10"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
    </svg>
  );
}

function ButterflyIllustration({ thickness }: { thickness: number }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 320 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Butterfly illustration for coloring"
    >
      <path
        d="M155 140 Q110 80 55 55 Q15 38 18 80 Q22 118 65 138 Q110 155 155 150"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      <path
        d="M165 140 Q210 80 265 55 Q305 38 302 80 Q298 118 255 138 Q210 155 165 150"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      <path
        d="M150 155 Q100 165 60 185 Q28 202 35 228 Q42 248 72 245 Q108 240 140 218 Q158 205 160 180"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      <path
        d="M170 155 Q220 165 260 185 Q292 202 285 228 Q278 248 248 245 Q212 240 180 218 Q162 205 160 180"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      <ellipse
        cx="90"
        cy="96"
        rx="22"
        ry="18"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.7}
        fill="white"
      />
      <ellipse
        cx="90"
        cy="96"
        rx="12"
        ry="10"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="white"
      />
      <circle
        cx="90"
        cy="96"
        r="5"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="white"
      />
      <ellipse
        cx="230"
        cy="96"
        rx="22"
        ry="18"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.7}
        fill="white"
      />
      <ellipse
        cx="230"
        cy="96"
        rx="12"
        ry="10"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="white"
      />
      <circle
        cx="230"
        cy="96"
        r="5"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="white"
      />
      <circle
        cx="92"
        cy="210"
        r="14"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.7}
        fill="white"
      />
      <circle
        cx="92"
        cy="210"
        r="7"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="white"
      />
      <circle
        cx="228"
        cy="210"
        r="14"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.7}
        fill="white"
      />
      <circle
        cx="228"
        cy="210"
        r="7"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="white"
      />
      <ellipse
        cx="160"
        cy="150"
        rx="8"
        ry="55"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      {[130, 145, 160, 175].map((y) => (
        <line
          key={`seg-${y}`}
          x1={153}
          y1={y}
          x2={167}
          y2={y}
          stroke="#1a1a1a"
          strokeWidth={thickness * 0.5}
        />
      ))}
      <circle
        cx="160"
        cy="88"
        r="14"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle
        cx="154"
        cy="85"
        r="4"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
      />
      <circle
        cx="166"
        cy="85"
        r="4"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
      />
      <circle cx="154" cy="85" r="2" fill="#1a1a1a" />
      <circle cx="166" cy="85" r="2" fill="#1a1a1a" />
      <path
        d="M155 75 Q142 50 128 38"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="none"
        strokeLinecap="round"
      />
      <circle
        cx="126"
        cy="36"
        r="5"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
      />
      <path
        d="M165 75 Q178 50 192 38"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="none"
        strokeLinecap="round"
      />
      <circle
        cx="194"
        cy="36"
        r="5"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
      />
    </svg>
  );
}

function VehicleIllustration({ thickness }: { thickness: number }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 320 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Car illustration for coloring"
    >
      <rect
        x="18"
        y="120"
        width="284"
        height="68"
        rx="14"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <path
        d="M72 120 L90 60 L230 60 L258 120 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        strokeLinejoin="round"
        fill="white"
      />
      <path
        d="M96 118 L108 68 L155 68 L155 118 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        strokeLinejoin="round"
        fill="white"
      />
      <path
        d="M163 118 L163 68 L212 68 L224 118 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        strokeLinejoin="round"
        fill="white"
      />
      <line
        x1="158"
        y1="120"
        x2="158"
        y2="184"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
      />
      <rect
        x="120"
        y="150"
        width="22"
        height="6"
        rx="3"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.7}
        fill="white"
      />
      <rect
        x="176"
        y="150"
        width="22"
        height="6"
        rx="3"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.7}
        fill="white"
      />
      <circle
        cx="82"
        cy="192"
        r="38"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle
        cx="82"
        cy="192"
        r="22"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.9}
        fill="white"
      />
      <circle cx="82" cy="192" r="8" fill="#1a1a1a" />
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={`lspoke-${deg}`}
            x1={82 + 10 * Math.cos(rad)}
            y1={192 + 10 * Math.sin(rad)}
            x2={82 + 20 * Math.cos(rad)}
            y2={192 + 20 * Math.sin(rad)}
            stroke="#1a1a1a"
            strokeWidth={thickness * 0.6}
          />
        );
      })}
      <circle
        cx="238"
        cy="192"
        r="38"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle
        cx="238"
        cy="192"
        r="22"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.9}
        fill="white"
      />
      <circle cx="238" cy="192" r="8" fill="#1a1a1a" />
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={`rspoke-${deg}`}
            x1={238 + 10 * Math.cos(rad)}
            y1={192 + 10 * Math.sin(rad)}
            x2={238 + 20 * Math.cos(rad)}
            y2={192 + 20 * Math.sin(rad)}
            stroke="#1a1a1a"
            strokeWidth={thickness * 0.6}
          />
        );
      })}
      <ellipse
        cx="296"
        cy="140"
        rx="14"
        ry="11"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <rect
        x="18"
        y="130"
        width="10"
        height="22"
        rx="4"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
    </svg>
  );
}

function TrainIllustration({ thickness }: { thickness: number }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 320 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Train illustration for coloring"
    >
      <rect
        x="20"
        y="80"
        width="270"
        height="130"
        rx="18"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <rect
        x="20"
        y="80"
        width="90"
        height="130"
        rx="18"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <rect
        x="40"
        y="100"
        width="50"
        height="45"
        rx="6"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <rect
        x="120"
        y="100"
        width="60"
        height="45"
        rx="6"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <rect
        x="195"
        y="100"
        width="60"
        height="45"
        rx="6"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle
        cx="60"
        cy="210"
        r="32"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle
        cx="60"
        cy="210"
        r="18"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
      />
      <circle cx="60" cy="210" r="8" fill="#1a1a1a" />
      <circle
        cx="160"
        cy="210"
        r="32"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle
        cx="160"
        cy="210"
        r="18"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
      />
      <circle cx="160" cy="210" r="8" fill="#1a1a1a" />
      <circle
        cx="260"
        cy="210"
        r="32"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle
        cx="260"
        cy="210"
        r="18"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
      />
      <circle cx="260" cy="210" r="8" fill="#1a1a1a" />
      <line
        x1="5"
        y1="243"
        x2="315"
        y2="243"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
      />
      <path
        d="M20 80 Q30 50 60 50 L80 50 Q90 50 100 80"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      {[0, 8, 16, 24].map((d) => (
        <line
          key={`smoke-${d}`}
          x1={50 + d}
          y1={50}
          x2={42 + d}
          y2={30}
          stroke="#1a1a1a"
          strokeWidth={thickness * 0.6}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

function NatureIllustration({ thickness }: { thickness: number }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 300 310"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Nature scene for coloring"
    >
      <circle
        cx="240"
        cy="55"
        r="42"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={`ray-${deg}`}
            x1={240 + 46 * Math.cos(rad)}
            y1={55 + 46 * Math.sin(rad)}
            x2={240 + 58 * Math.cos(rad)}
            y2={55 + 58 * Math.sin(rad)}
            stroke="#1a1a1a"
            strokeWidth={thickness * 0.8}
            strokeLinecap="round"
          />
        );
      })}
      <path
        d="M35 68 Q35 52 48 52 Q51 44 63 46 Q68 36 82 40 Q90 34 96 42 Q108 38 108 52 Q114 55 112 68 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      <rect
        x="135"
        y="170"
        width="30"
        height="130"
        rx="8"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <path
        d="M85 175 L150 88 L215 175 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        strokeLinejoin="round"
        fill="white"
      />
      <path
        d="M98 148 L150 60 L202 148 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        strokeLinejoin="round"
        fill="white"
      />
      <path
        d="M112 118 L150 35 L188 118 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        strokeLinejoin="round"
        fill="white"
      />
      <rect
        x="32"
        y="205"
        width="18"
        height="90"
        rx="5"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <path
        d="M12 210 L41 148 L70 210 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        strokeLinejoin="round"
        fill="white"
      />
      <rect
        x="248"
        y="205"
        width="18"
        height="90"
        rx="5"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <path
        d="M228 210 L257 148 L286 210 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        strokeLinejoin="round"
        fill="white"
      />
      {[22, 48, 70, 230, 252, 276].map((x) => (
        <g key={`flower-${x}`}>
          <line
            x1={x}
            y1={295}
            x2={x}
            y2={268}
            stroke="#1a1a1a"
            strokeWidth={thickness * 0.7}
            strokeLinecap="round"
          />
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <ellipse
                key={`petal-${x}-${deg}`}
                cx={x + 7 * Math.cos(rad)}
                cy={265 + 7 * Math.sin(rad)}
                rx={4}
                ry={6}
                transform={`rotate(${deg} ${x + 7 * Math.cos(rad)} ${265 + 7 * Math.sin(rad)})`}
                stroke="#1a1a1a"
                strokeWidth={thickness * 0.5}
                fill="white"
              />
            );
          })}
          <circle
            cx={x}
            cy={265}
            r={5}
            stroke="#1a1a1a"
            strokeWidth={thickness * 0.6}
            fill="white"
          />
        </g>
      ))}
      <path
        d="M5 298 Q75 290 150 298 Q225 306 295 298"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FantasyIllustration({ thickness }: { thickness: number }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 300 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Fantasy castle for coloring"
    >
      <rect
        x="55"
        y="138"
        width="190"
        height="168"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <path
        d="M123 306 L123 258 Q150 240 177 258 L177 306"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      <rect
        x="30"
        y="108"
        width="48"
        height="198"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      {[30, 44, 58].map((x) => (
        <rect
          key={`lb-${x}`}
          x={x}
          y={90}
          width={10}
          height={20}
          rx={2}
          stroke="#1a1a1a"
          strokeWidth={thickness}
          fill="white"
        />
      ))}
      <path
        d="M44 155 L44 135 Q54 125 64 135 L64 155"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      <rect
        x="222"
        y="108"
        width="48"
        height="198"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      {[222, 236, 250].map((x) => (
        <rect
          key={`rb-${x}`}
          x={x}
          y={90}
          width={10}
          height={20}
          rx={2}
          stroke="#1a1a1a"
          strokeWidth={thickness}
          fill="white"
        />
      ))}
      <path
        d="M234 155 L234 135 Q244 125 254 135 L254 155"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      {[55, 72, 89, 106, 150, 167, 184, 201, 218].map((x) => (
        <rect
          key={`cb-${x}`}
          x={x}
          y={120}
          width={10}
          height={20}
          rx={2}
          stroke="#1a1a1a"
          strokeWidth={thickness}
          fill="white"
        />
      ))}
      <line
        x1="54"
        y1="22"
        x2="54"
        y2="90"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
      />
      <path
        d="M54 22 L80 34 L54 46 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
      />
      <line
        x1="246"
        y1="22"
        x2="246"
        y2="90"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
      />
      <path
        d="M246 22 L272 34 L246 46 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
      />
      {[
        [18, 18],
        [150, 10],
        [282, 22],
        [10, 70],
        [290, 75],
      ].map(([cx, cy]) => (
        <path
          key={`star-${cx}-${cy}`}
          d={`M${cx} ${cy - 7} L${cx + 2} ${cy - 2} L${cx + 8} ${cy - 2} L${cx + 3} ${cy + 2} L${cx + 5} ${cy + 8} L${cx} ${cy + 5} L${cx - 5} ${cy + 8} L${cx - 3} ${cy + 2} L${cx - 8} ${cy - 2} L${cx - 2} ${cy - 2} Z`}
          stroke="#1a1a1a"
          strokeWidth={thickness * 0.5}
          fill="white"
        />
      ))}
    </svg>
  );
}

function DinosaurIllustration({ thickness }: { thickness: number }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 300 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Dinosaur illustration for coloring"
    >
      <ellipse
        cx="155"
        cy="220"
        rx="90"
        ry="80"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <path
        d="M110 155 Q100 175 108 195"
        stroke="#1a1a1a"
        strokeWidth={thickness + 2}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M175 148 Q185 168 182 192"
        stroke="#1a1a1a"
        strokeWidth={thickness + 2}
        fill="none"
        strokeLinecap="round"
      />
      <ellipse
        cx="142"
        cy="120"
        rx="68"
        ry="52"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <path
        d="M185 120 Q220 118 230 128 Q230 140 215 142 Q198 144 185 138 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      <circle
        cx="170"
        cy="100"
        r="18"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle cx="172" cy="100" r="11" fill="#1a1a1a" />
      <circle cx="175" cy="96" r="4" fill="white" />
      <path
        d="M155 85 Q172 80 190 84"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="none"
        strokeLinecap="round"
      />
      {[188, 198, 208, 218].map((x) => (
        <path
          key={`tooth-${x}`}
          d={`M${x} 140 L${x + 3} 152 L${x + 6} 140`}
          stroke="#1a1a1a"
          strokeWidth={thickness * 0.7}
          fill="white"
          strokeLinejoin="round"
        />
      ))}
      {[150, 165, 180, 195, 210, 225].map((x, i) => (
        <ellipse
          key={`spine-${x}`}
          cx={x}
          cy={145 - i * 3}
          rx={8}
          ry={12}
          stroke="#1a1a1a"
          strokeWidth={thickness * 0.8}
          fill="white"
        />
      ))}
      <path
        d="M242 240 Q275 218 285 192 Q292 168 278 155 Q266 148 258 162"
        stroke="#1a1a1a"
        strokeWidth={thickness + 1}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M110 188 Q88 195 78 208"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="none"
        strokeLinecap="round"
      />
      <ellipse
        cx="72"
        cy="213"
        rx="14"
        ry="10"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <rect
        x="100"
        y="288"
        width="50"
        height="45"
        rx="14"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <rect
        x="175"
        y="288"
        width="50"
        height="45"
        rx="14"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      {[220, 240, 260].map((y) => (
        <ellipse
          key={`belly-${y}`}
          cx={148}
          cy={y}
          rx={30}
          ry={10}
          stroke="#1a1a1a"
          strokeWidth={thickness * 0.6}
          fill="white"
        />
      ))}
    </svg>
  );
}

// ── Plants Illustration ────────────────────────────────────────────────────────
function PlantsIllustration({ thickness }: { thickness: number }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 300 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Sunflower garden illustration for coloring"
    >
      {/* Main sunflower stem */}
      <line
        x1="150"
        y1="300"
        x2="150"
        y2="120"
        stroke="#1a1a1a"
        strokeWidth={thickness + 1}
        strokeLinecap="round"
      />
      {/* Leaves on stem */}
      <path
        d="M150 220 Q120 195 105 170 Q120 190 150 200"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      <path
        d="M150 180 Q180 155 195 130 Q180 150 150 165"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      {/* Sunflower center */}
      <circle
        cx="150"
        cy="100"
        r="30"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle
        cx="150"
        cy="100"
        r="18"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.7}
        fill="white"
      />
      {/* Petal pattern inside center */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <circle
            key={`seed-${deg}`}
            cx={150 + 9 * Math.cos(rad)}
            cy={100 + 9 * Math.sin(rad)}
            r="3"
            stroke="#1a1a1a"
            strokeWidth={thickness * 0.5}
            fill="white"
          />
        );
      })}
      {/* Petals */}
      {[
        0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270,
        292.5, 315, 337.5,
      ].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const cx = 150 + 42 * Math.cos(rad);
        const cy = 100 + 42 * Math.sin(rad);
        return (
          <ellipse
            key={`petal-${deg}`}
            cx={cx}
            cy={cy}
            rx="8"
            ry="14"
            transform={`rotate(${deg} ${cx} ${cy})`}
            stroke="#1a1a1a"
            strokeWidth={thickness * 0.7}
            fill="white"
          />
        );
      })}
      {/* Left small flower */}
      <line
        x1="70"
        y1="295"
        x2="70"
        y2="195"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        strokeLinecap="round"
      />
      <circle
        cx="70"
        cy="175"
        r="18"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const cx = 70 + 26 * Math.cos(rad);
        const cy = 175 + 26 * Math.sin(rad);
        return (
          <ellipse
            key={`lpetal-${deg}`}
            cx={cx}
            cy={cy}
            rx="7"
            ry="12"
            transform={`rotate(${deg} ${cx} ${cy})`}
            stroke="#1a1a1a"
            strokeWidth={thickness * 0.7}
            fill="white"
          />
        );
      })}
      {/* Right small flower */}
      <line
        x1="230"
        y1="295"
        x2="230"
        y2="195"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        strokeLinecap="round"
      />
      <circle
        cx="230"
        cy="175"
        r="18"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const cx = 230 + 26 * Math.cos(rad);
        const cy = 175 + 26 * Math.sin(rad);
        return (
          <ellipse
            key={`rpetal-${deg}`}
            cx={cx}
            cy={cy}
            rx="7"
            ry="12"
            transform={`rotate(${deg} ${cx} ${cy})`}
            stroke="#1a1a1a"
            strokeWidth={thickness * 0.7}
            fill="white"
          />
        );
      })}
      {/* Ground with grass */}
      <path
        d="M5 300 Q75 292 150 300 Q225 308 295 300"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="none"
        strokeLinecap="round"
      />
      {[20, 40, 60, 90, 120, 180, 210, 240, 265, 285].map((x) => (
        <g key={`grass-${x}`}>
          <line
            x1={x}
            y1={300}
            x2={x - 5}
            y2={283}
            stroke="#1a1a1a"
            strokeWidth={thickness * 0.6}
            strokeLinecap="round"
          />
          <line
            x1={x + 5}
            y1={300}
            x2={x + 5}
            y2={282}
            stroke="#1a1a1a"
            strokeWidth={thickness * 0.6}
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
}

// ── Space Illustration ─────────────────────────────────────────────────────────
function SpaceIllustration({ thickness }: { thickness: number }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 300 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Saturn planet illustration for coloring"
    >
      {/* Planet body */}
      <circle
        cx="150"
        cy="148"
        r="72"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      {/* Planet surface lines */}
      {[120, 135, 150, 165, 180].map((y) => {
        const dy = y - 148;
        const halfW = Math.sqrt(Math.max(0, 72 * 72 - dy * dy));
        return (
          <path
            key={`surface-${y}`}
            d={`M${150 - halfW * 0.85} ${y} Q150 ${y + 4} ${150 + halfW * 0.85} ${y}`}
            stroke="#1a1a1a"
            strokeWidth={thickness * 0.5}
            fill="none"
          />
        );
      })}
      {/* Main ring (wide, tilted ellipse) */}
      <ellipse
        cx="150"
        cy="148"
        rx="115"
        ry="22"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="none"
      />
      <ellipse
        cx="150"
        cy="148"
        rx="95"
        ry="17"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.7}
        fill="none"
      />
      <ellipse
        cx="150"
        cy="148"
        rx="78"
        ry="13"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.5}
        fill="none"
      />
      {/* Stars scattered */}
      {[
        [25, 30],
        [270, 20],
        [40, 250],
        [260, 260],
        [15, 150],
        [280, 150],
        [130, 15],
        [180, 280],
        [50, 80],
        [245, 90],
      ].map(([x, y]) => (
        <g key={`star-${x}-${y}`}>
          <line
            x1={x - 5}
            y1={y}
            x2={x + 5}
            y2={y}
            stroke="#1a1a1a"
            strokeWidth={thickness * 0.6}
            strokeLinecap="round"
          />
          <line
            x1={x}
            y1={y - 5}
            x2={x}
            y2={y + 5}
            stroke="#1a1a1a"
            strokeWidth={thickness * 0.6}
            strokeLinecap="round"
          />
        </g>
      ))}
      {/* Moon */}
      <circle
        cx="245"
        cy="55"
        r="20"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle
        cx="238"
        cy="50"
        r="5"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.5}
        fill="white"
      />
      <circle
        cx="250"
        cy="62"
        r="4"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.5}
        fill="white"
      />
      <circle
        cx="240"
        cy="63"
        r="3"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.5}
        fill="white"
      />
    </svg>
  );
}

// ── Ocean Illustration ─────────────────────────────────────────────────────────
function OceanIllustration({ thickness }: { thickness: number }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 300 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Dolphin ocean illustration for coloring"
    >
      {/* Water waves */}
      <path
        d="M5 240 Q40 225 75 240 Q110 255 145 240 Q180 225 215 240 Q250 255 295 240"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.7}
        fill="none"
      />
      <path
        d="M5 260 Q40 245 75 260 Q110 275 145 260 Q180 245 215 260 Q250 275 295 260"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.7}
        fill="none"
      />
      <path
        d="M5 280 Q55 265 105 280 Q155 295 205 280 Q255 265 295 280"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.7}
        fill="none"
      />
      {/* Dolphin body */}
      <path
        d="M60 180 Q85 130 140 125 Q195 120 220 148 Q235 160 225 180 Q210 200 175 205 Q120 210 80 195 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      {/* Dolphin tail */}
      <path
        d="M58 182 Q30 175 15 195 Q30 195 35 210 Q25 225 35 230 Q55 220 65 200"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      {/* Dolphin fin */}
      <path
        d="M145 128 Q155 85 175 90 Q165 115 170 128"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      {/* Pectoral fin */}
      <path
        d="M100 175 Q85 200 75 218 Q100 205 120 182"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      {/* Eye */}
      <circle
        cx="210"
        cy="148"
        r="8"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle cx="211" cy="148" r="4" fill="#1a1a1a" />
      <circle cx="213" cy="146" r="1.5" fill="white" />
      {/* Smile line */}
      <path
        d="M220 162 Q215 168 208 165"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.7}
        fill="none"
        strokeLinecap="round"
      />
      {/* Bubbles */}
      <circle
        cx="240"
        cy="120"
        r="6"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="white"
      />
      <circle
        cx="255"
        cy="105"
        r="4"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="white"
      />
      <circle
        cx="265"
        cy="92"
        r="3"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="white"
      />
      {/* Fish */}
      <ellipse
        cx="270"
        cy="160"
        rx="16"
        ry="10"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
      />
      <path
        d="M254 160 L242 150 L242 170 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.7}
        fill="white"
        strokeLinejoin="round"
      />
      <circle cx="272" cy="158" r="3" fill="#1a1a1a" />
      {/* Starfish */}
      <path
        d="M35 230 L38 238 L46 235 L40 242 L43 250 L35 246 L27 250 L30 242 L24 235 L32 238 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="white"
      />
    </svg>
  );
}

// ── Bugs Illustration ──────────────────────────────────────────────────────────
function BugsIllustration({ thickness }: { thickness: number }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 300 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Dragonfly and bugs illustration for coloring"
    >
      {/* Main dragonfly body */}
      <ellipse
        cx="150"
        cy="150"
        rx="10"
        ry="65"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      {/* Body segments */}
      {[115, 130, 145, 160, 175, 190].map((y) => (
        <line
          key={`seg-${y}`}
          x1={142}
          y1={y}
          x2={158}
          y2={y}
          stroke="#1a1a1a"
          strokeWidth={thickness * 0.5}
        />
      ))}
      {/* Head */}
      <circle
        cx="150"
        cy="90"
        r="18"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle
        cx="142"
        cy="86"
        r="6"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
      />
      <circle
        cx="158"
        cy="86"
        r="6"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
      />
      <circle cx="142" cy="86" r="3" fill="#1a1a1a" />
      <circle cx="158" cy="86" r="3" fill="#1a1a1a" />
      {/* Antennae */}
      <path
        d="M144 74 Q138 55 130 45"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.7}
        fill="none"
        strokeLinecap="round"
      />
      <circle
        cx="128"
        cy="43"
        r="3"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="white"
      />
      <path
        d="M156 74 Q162 55 170 45"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.7}
        fill="none"
        strokeLinecap="round"
      />
      <circle
        cx="172"
        cy="43"
        r="3"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="white"
      />
      {/* Wings - upper pair */}
      <path
        d="M148 118 Q95 90 52 105 Q65 125 105 130 Q130 130 148 125"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      <path
        d="M152 118 Q205 90 248 105 Q235 125 195 130 Q170 130 152 125"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      {/* Wing veins */}
      <path
        d="M100 108 Q90 115 88 122"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.4}
        fill="none"
      />
      <path
        d="M120 112 Q115 120 112 127"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.4}
        fill="none"
      />
      <path
        d="M200 108 Q210 115 212 122"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.4}
        fill="none"
      />
      <path
        d="M180 112 Q185 120 188 127"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.4}
        fill="none"
      />
      {/* Wings - lower pair */}
      <path
        d="M148 132 Q90 115 48 135 Q62 158 105 152 Q130 148 148 142"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      <path
        d="M152 132 Q210 115 252 135 Q238 158 195 152 Q170 148 152 142"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      {/* Ladybug in corner */}
      <ellipse
        cx="38"
        cy="245"
        rx="22"
        ry="18"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
      />
      <line
        x1="38"
        y1="227"
        x2="38"
        y2="263"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
      />
      <circle
        cx="28"
        cy="238"
        r="4"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.5}
        fill="white"
      />
      <circle
        cx="48"
        cy="238"
        r="4"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.5}
        fill="white"
      />
      <circle
        cx="25"
        cy="250"
        r="3.5"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.5}
        fill="white"
      />
      <circle
        cx="51"
        cy="250"
        r="3.5"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.5}
        fill="white"
      />
      <circle
        cx="38"
        cy="226"
        r="8"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
      />
      {/* Honeybee in corner */}
      <ellipse
        cx="262"
        cy="248"
        rx="18"
        ry="12"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
      />
      {[238, 248, 258, 268, 278].map((x) => (
        <line
          key={`stripe-${x}`}
          x1={x}
          y1={248 - 10}
          x2={x}
          y2={248 + 10}
          stroke="#1a1a1a"
          strokeWidth={thickness * 0.5}
        />
      ))}
      <circle
        cx="278"
        cy="246"
        r="8"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.7}
        fill="white"
      />
      <ellipse
        cx="256"
        cy="234"
        rx="12"
        ry="7"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="white"
      />
      <ellipse
        cx="268"
        cy="234"
        rx="12"
        ry="7"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="white"
      />
    </svg>
  );
}

// ── Fairy Tales Illustration ───────────────────────────────────────────────────
function FairyTalesIllustration({ thickness }: { thickness: number }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 300 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Fairy tale coach illustration for coloring"
    >
      {/* Cinderella's coach body */}
      <ellipse
        cx="148"
        cy="188"
        rx="88"
        ry="62"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      {/* Coach window circles */}
      <circle
        cx="118"
        cy="178"
        r="22"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle
        cx="118"
        cy="178"
        r="15"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="white"
      />
      <circle
        cx="178"
        cy="178"
        r="22"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle
        cx="178"
        cy="178"
        r="15"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="white"
      />
      {/* Stars in windows */}
      {[
        [118, 178],
        [178, 178],
      ].map(([cx, cy]) => (
        <path
          key={`wstar-${cx}-${cy}`}
          d={`M${cx} ${cy - 7} L${cx + 2} ${cy - 2} L${cx + 7} ${cy - 2} L${cx + 3} ${cy + 2} L${cx + 5} ${cy + 7} L${cx} ${cy + 4} L${cx - 5} ${cy + 7} L${cx - 3} ${cy + 2} L${cx - 7} ${cy - 2} L${cx - 2} ${cy - 2} Z`}
          stroke="#1a1a1a"
          strokeWidth={thickness * 0.4}
          fill="white"
        />
      ))}
      {/* Door seam */}
      <line
        x1="148"
        y1="128"
        x2="148"
        y2="248"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.7}
      />
      {/* Coach roof / top ornament */}
      <path
        d="M70 135 Q100 110 148 105 Q196 110 226 135"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <path
        d="M100 118 Q148 98 196 118"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="none"
      />
      {/* Roof stars */}
      {[
        [130, 108],
        [148, 100],
        [166, 108],
      ].map(([cx, cy]) => (
        <circle
          key={`roofstar-${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r="4"
          stroke="#1a1a1a"
          strokeWidth={thickness * 0.5}
          fill="white"
        />
      ))}
      {/* Wheels */}
      <circle
        cx="72"
        cy="238"
        r="30"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
        const r = (deg * Math.PI) / 180;
        return (
          <line
            key={`lspoke-${deg}`}
            x1={72 + 10 * Math.cos(r)}
            y1={238 + 10 * Math.sin(r)}
            x2={72 + 27 * Math.cos(r)}
            y2={238 + 27 * Math.sin(r)}
            stroke="#1a1a1a"
            strokeWidth={thickness * 0.6}
          />
        );
      })}
      <circle
        cx="72"
        cy="238"
        r="9"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
      />
      <circle
        cx="224"
        cy="238"
        r="30"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
        const r = (deg * Math.PI) / 180;
        return (
          <line
            key={`rspoke-${deg}`}
            x1={224 + 10 * Math.cos(r)}
            y1={238 + 10 * Math.sin(r)}
            x2={224 + 27 * Math.cos(r)}
            y2={238 + 27 * Math.sin(r)}
            stroke="#1a1a1a"
            strokeWidth={thickness * 0.6}
          />
        );
      })}
      <circle
        cx="224"
        cy="238"
        r="9"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
      />
      {/* Ground line */}
      <path
        d="M10 268 Q155 258 290 268"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.6}
        fill="none"
      />
      {/* Stars / sparkles */}
      {[
        [20, 60],
        [280, 45],
        [255, 170],
        [35, 195],
      ].map(([sx, sy]) => (
        <path
          key={`sparkle-${sx}-${sy}`}
          d={`M${sx} ${sy - 8} L${sx + 2} ${sy - 2} L${sx + 8} ${sy - 2} L${sx + 3} ${sy + 2} L${sx + 5} ${sy + 8} L${sx} ${sy + 4} L${sx - 5} ${sy + 8} L${sx - 3} ${sy + 2} L${sx - 8} ${sy - 2} L${sx - 2} ${sy - 2} Z`}
          stroke="#1a1a1a"
          strokeWidth={thickness * 0.5}
          fill="white"
        />
      ))}
    </svg>
  );
}

function GeometricIllustration({ thickness }: { thickness: number }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 280 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Geometric mandala for coloring"
    >
      <circle
        cx="140"
        cy="140"
        r="125"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle
        cx="140"
        cy="140"
        r="100"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle
        cx="140"
        cy="140"
        r="75"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle
        cx="140"
        cy="140"
        r="50"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <circle
        cx="140"
        cy="140"
        r="25"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={`gl-${deg}`}
            x1={140 + 25 * Math.cos(rad)}
            y1={140 + 25 * Math.sin(rad)}
            x2={140 + 125 * Math.cos(rad)}
            y2={140 + 125 * Math.sin(rad)}
            stroke="#1a1a1a"
            strokeWidth={thickness * 0.5}
          />
        );
      })}
    </svg>
  );
}

function TracingIllustration({ thickness }: { thickness: number }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 280 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Tracing exercise"
    >
      <path
        d="M140 125 Q100 75 55 60 Q25 53 28 82 Q32 108 70 110 Q105 115 140 125"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        strokeDasharray="10 7"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M140 125 Q180 75 225 60 Q255 53 252 82 Q248 108 210 110 Q175 115 140 125"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        strokeDasharray="10 7"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M140 125 Q112 148 78 162 Q50 172 52 152 Q54 134 82 130 Q110 128 140 125"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        strokeDasharray="10 7"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M140 125 Q168 148 202 162 Q230 172 228 152 Q226 134 198 130 Q170 128 140 125"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        strokeDasharray="10 7"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse
        cx="140"
        cy="125"
        rx="9"
        ry="42"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        strokeDasharray="10 7"
        fill="white"
      />
      <path
        d="M134 83 Q122 54 112 42"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        strokeDasharray="8 6"
        fill="none"
        strokeLinecap="round"
      />
      <circle
        cx="110"
        cy="38"
        r="7"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        strokeDasharray="5 4"
        fill="white"
      />
      <path
        d="M146 83 Q158 54 168 42"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        strokeDasharray="8 6"
        fill="none"
        strokeLinecap="round"
      />
      <circle
        cx="170"
        cy="38"
        r="7"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        strokeDasharray="5 4"
        fill="white"
      />
      <text
        x="140"
        y="240"
        textAnchor="middle"
        fontSize="13"
        fill="#1a1a1a"
        fontFamily="sans-serif"
      >
        ← Trace the dotted lines! →
      </text>
    </svg>
  );
}

function PuzzleIllustration() {
  const letters = [
    ["C", "A", "T", "S", "U", "N"],
    ["O", "D", "O", "G", "K", "I"],
    ["L", "O", "V", "E", "I", "T"],
    ["O", "B", "I", "R", "D", "E"],
    ["R", "O", "S", "E", "N", "Y"],
    ["S", "T", "A", "R", "S", "Z"],
  ];
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Word search puzzle"
    >
      <rect
        x="15"
        y="15"
        width="210"
        height="210"
        rx="6"
        stroke="#1a1a1a"
        strokeWidth="2"
        fill="white"
      />
      {letters.map((row, ri) =>
        row.map((letter, ci) => (
          <g key={`cell-${ri}-${ci}-${letter}`}>
            <rect
              x={15 + ci * 35}
              y={15 + ri * 35}
              width="35"
              height="35"
              stroke="#1a1a1a"
              strokeWidth="1"
              fill="white"
            />
            <text
              x={15 + ci * 35 + 17.5}
              y={15 + ri * 35 + 23}
              textAnchor="middle"
              fontSize="16"
              fontWeight="700"
              fill="#1a1a1a"
              fontFamily="monospace"
            >
              {letter}
            </text>
          </g>
        )),
      )}
      <text
        x="120"
        y="235"
        textAnchor="middle"
        fontSize="11"
        fill="#1a1a1a"
        fontFamily="sans-serif"
      >
        Find: CAT, DOG, BIRD, STAR, LOVE
      </text>
    </svg>
  );
}

function StepByStepIllustration({ thickness }: { thickness: number }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 280 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Step-by-step drawing guide"
    >
      <text
        x="20"
        y="30"
        fontSize="11"
        fontWeight="700"
        fill="#1a1a1a"
        fontFamily="sans-serif"
      >
        Step 1
      </text>
      <circle
        cx="52"
        cy="72"
        r="28"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <path
        d="M80 72 L96 72"
        stroke="#1a1a1a"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M93 68 L98 72 L93 76"
        stroke="#1a1a1a"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <text
        x="104"
        y="30"
        fontSize="11"
        fontWeight="700"
        fill="#1a1a1a"
        fontFamily="sans-serif"
      >
        Step 2
      </text>
      <circle
        cx="140"
        cy="72"
        r="28"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <path
        d="M124 52 L116 30 L134 48 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      <path
        d="M156 52 L164 30 L146 48 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      <path
        d="M168 72 L184 72"
        stroke="#1a1a1a"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M181 68 L186 72 L181 76"
        stroke="#1a1a1a"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <text
        x="192"
        y="30"
        fontSize="11"
        fontWeight="700"
        fill="#1a1a1a"
        fontFamily="sans-serif"
      >
        Step 3
      </text>
      <circle
        cx="228"
        cy="72"
        r="28"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <path
        d="M212 52 L204 30 L222 48 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      <path
        d="M244 52 L252 30 L234 48 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      <circle
        cx="219"
        cy="66"
        r="5"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
      />
      <circle
        cx="237"
        cy="66"
        r="5"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
      />
      <circle cx="219" cy="67" r="2.5" fill="#1a1a1a" />
      <circle cx="237" cy="67" r="2.5" fill="#1a1a1a" />
      <text
        x="60"
        y="130"
        fontSize="11"
        fontWeight="700"
        fill="#1a1a1a"
        fontFamily="sans-serif"
      >
        Step 4: Add your details!
      </text>
      <circle
        cx="140"
        cy="198"
        r="48"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <path
        d="M116 172 L106 148 L128 168 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      <path
        d="M164 172 L174 148 L152 168 Z"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
        strokeLinejoin="round"
      />
      <ellipse
        cx="126"
        cy="190"
        rx="8"
        ry="10"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <ellipse
        cx="154"
        cy="190"
        rx="8"
        ry="10"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <ellipse cx="126" cy="191" rx="4" ry="6" fill="#1a1a1a" />
      <ellipse cx="154" cy="191" rx="4" ry="6" fill="#1a1a1a" />
      <path
        d="M130 208 Q140 216 150 208"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ShadingIllustration({ thickness }: { thickness: number }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 260 250"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Shading exercise"
    >
      <circle
        cx="130"
        cy="110"
        r="80"
        stroke="#1a1a1a"
        strokeWidth={thickness}
        fill="white"
      />
      <text
        x="88"
        y="85"
        fontSize="9"
        fill="#1a1a1a"
        fontFamily="sans-serif"
        fontWeight="600"
      >
        Light
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <path
          key={`shade-${i}`}
          d={`M ${172 - i * 5} ${80 + i * 10} Q ${180 - i * 4} ${105 + i * 5} ${168 - i * 6} ${132 + i * 6}`}
          stroke="#1a1a1a"
          strokeWidth={0.5 + i * 0.25}
          fill="none"
          strokeLinecap="round"
          opacity={0.12 + i * 0.09}
        />
      ))}
      <text
        x="148"
        y="120"
        fontSize="9"
        fill="#1a1a1a"
        fontFamily="sans-serif"
        fontWeight="600"
      >
        Shadow
      </text>
      <ellipse
        cx="140"
        cy="198"
        rx="68"
        ry="18"
        stroke="#1a1a1a"
        strokeWidth={thickness * 0.8}
        fill="white"
        strokeDasharray="6 5"
      />
      <text
        x="130"
        y="228"
        textAnchor="middle"
        fontSize="10"
        fill="#1a1a1a"
        fontFamily="sans-serif"
      >
        Press lightly → Press firmly
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect
          key={`scale-${i}`}
          x={42 + i * 22}
          y={232}
          width="20"
          height="10"
          rx="2"
          fill={`rgba(0,0,0,${0.05 + i * 0.12})`}
          stroke="#1a1a1a"
          strokeWidth="0.6"
        />
      ))}
    </svg>
  );
}

function CoverIllustration({
  title,
  childName,
  themeEmoji,
}: { title: string; childName: string; themeEmoji: string }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
        padding: "24px 16px",
        width: "100%",
      }}
    >
      <div style={{ fontSize: "72px", lineHeight: 1 }}>{themeEmoji}</div>
      <h1
        style={{
          fontFamily: "'Bricolage Grotesque', sans-serif",
          fontSize: "24px",
          fontWeight: 900,
          textAlign: "center",
          color: "#1a1a1a",
          lineHeight: 1.25,
          maxWidth: "260px",
          margin: 0,
          textTransform: "uppercase",
          letterSpacing: "0.5px",
        }}
      >
        {title}
      </h1>
      {childName && (
        <div
          style={{
            border: "2.5px dashed #1a1a1a",
            borderRadius: "14px",
            padding: "10px 24px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontSize: "11px",
              color: "#555",
              marginBottom: "3px",
              fontFamily: "sans-serif",
              letterSpacing: "1px",
              textTransform: "uppercase",
            }}
          >
            This book belongs to
          </p>
          <p
            style={{
              fontSize: "20px",
              fontWeight: 800,
              color: "#1a1a1a",
              fontFamily: "'Bricolage Grotesque', sans-serif",
              margin: 0,
            }}
          >
            {childName}
          </p>
        </div>
      )}
      <div
        style={{
          display: "flex",
          gap: "10px",
          fontSize: "20px",
          marginTop: "4px",
        }}
      >
        <span>⭐</span>
        <span>🌈</span>
        <span>✨</span>
        <span>🌈</span>
        <span>⭐</span>
      </div>
    </div>
  );
}

function CertificateLayout({
  childName,
  title,
}: { childName: string; title: string }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "14px",
        padding: "20px",
        border: "3px double #1a1a1a",
        borderRadius: "10px",
        margin: "10px",
        minHeight: "220px",
      }}
    >
      <div style={{ fontSize: "32px" }}>🏆</div>
      <div
        style={{
          fontSize: "10px",
          letterSpacing: "3px",
          color: "#555",
          fontFamily: "sans-serif",
          textTransform: "uppercase",
        }}
      >
        Certificate of Achievement
      </div>
      <div
        style={{
          fontSize: "13px",
          color: "#1a1a1a",
          fontFamily: "sans-serif",
          textAlign: "center",
        }}
      >
        This certifies that
      </div>
      <div
        style={{
          borderBottom: "2px solid #1a1a1a",
          minWidth: "200px",
          textAlign: "center",
          paddingBottom: "4px",
          fontSize: "20px",
          fontWeight: 800,
          fontFamily: "'Bricolage Grotesque', sans-serif",
          color: "#1a1a1a",
        }}
      >
        {childName || "________________________"}
      </div>
      <div
        style={{
          fontSize: "12px",
          color: "#333",
          textAlign: "center",
          fontFamily: "sans-serif",
          lineHeight: 1.6,
        }}
      >
        has successfully completed
        <br />
        <strong>{title}</strong>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
          marginTop: "14px",
        }}
      >
        <div style={{ textAlign: "center", flex: 1 }}>
          <div
            style={{
              borderTop: "1px solid #1a1a1a",
              paddingTop: "4px",
              fontSize: "10px",
              color: "#555",
              fontFamily: "sans-serif",
            }}
          >
            Date
          </div>
        </div>
        <div style={{ textAlign: "center", flex: 1 }}>
          <div
            style={{
              borderTop: "1px solid #1a1a1a",
              paddingTop: "4px",
              fontSize: "10px",
              color: "#555",
              fontFamily: "sans-serif",
            }}
          >
            Signature
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Illustration picker — strictly theme-segregated ──────────────────────────

function getColoringIllustration(
  theme: string,
  subjectIndex: number,
  thickness: number,
) {
  const t = theme.toLowerCase().trim();
  const th = Math.max(1, thickness);

  if (t.includes("vehicle") || t === "vehicles") {
    const variants = [VehicleIllustration, TrainIllustration];
    const Comp = variants[subjectIndex % variants.length];
    return <Comp thickness={th} />;
  }
  if (t.includes("nature") || t === "nature") {
    const variant = subjectIndex % 3;
    if (variant === 1) return <ButterflyIllustration thickness={th} />;
    return <NatureIllustration thickness={th} />;
  }
  if (t === "fantasy" || t.includes("fantasy")) {
    return <FantasyIllustration thickness={th} />;
  }
  if (t === "plants" || t.includes("plant")) {
    return <PlantsIllustration thickness={th} />;
  }
  if (t === "space" || t.includes("space")) {
    return <SpaceIllustration thickness={th} />;
  }
  if (t === "ocean" || t.includes("ocean") || t.includes("marine")) {
    return <OceanIllustration thickness={th} />;
  }
  if (t === "dinosaurs" || t.includes("dinosaur") || t.includes("dino")) {
    return <DinosaurIllustration thickness={th} />;
  }
  if (t === "bugs" || t.includes("bug") || t.includes("insect")) {
    return <BugsIllustration thickness={th} />;
  }
  if (
    t === "fairytales" ||
    t.includes("fairy") ||
    t.includes("tale") ||
    t.includes("storybook")
  ) {
    return <FairyTalesIllustration thickness={th} />;
  }
  // Animals (default) — cycle through animal variants
  const animalVariants = [
    LionIllustration,
    ElephantIllustration,
    ButterflyIllustration,
    DinosaurIllustration,
  ];
  const Comp = animalVariants[subjectIndex % animalVariants.length];
  return <Comp thickness={th} />;
}

// ─── SVG Border Overlay ────────────────────────────────────────────────────────

function SvgBorderOverlay({ borderStyle }: { borderStyle: string }) {
  const stroke = "#1a1a1a";
  const pad = 10;
  const vw = 440;
  const vh = 580;
  const iw = vw - pad * 2;
  const ih = vh - pad * 2;

  switch (borderStyle) {
    case "plain_thin":
      return (
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
          viewBox={`0 0 ${vw} ${vh}`}
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <rect
            x={pad}
            y={pad}
            width={iw}
            height={ih}
            fill="none"
            stroke={stroke}
            strokeWidth="2"
            rx="2"
          />
        </svg>
      );
    case "plain_thick":
      return (
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
          viewBox={`0 0 ${vw} ${vh}`}
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <rect
            x={pad}
            y={pad}
            width={iw}
            height={ih}
            fill="none"
            stroke={stroke}
            strokeWidth="8"
            rx="2"
          />
        </svg>
      );
    case "dotted":
      return (
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
          viewBox={`0 0 ${vw} ${vh}`}
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <rect
            x={pad}
            y={pad}
            width={iw}
            height={ih}
            fill="none"
            stroke={stroke}
            strokeWidth="3"
            strokeDasharray="4 5"
            rx="2"
          />
        </svg>
      );
    case "dashed":
      return (
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
          viewBox={`0 0 ${vw} ${vh}`}
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <rect
            x={pad}
            y={pad}
            width={iw}
            height={ih}
            fill="none"
            stroke={stroke}
            strokeWidth="3"
            strokeDasharray="14 8"
            rx="2"
          />
        </svg>
      );
    case "double_line":
      return (
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
          viewBox={`0 0 ${vw} ${vh}`}
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <rect
            x={pad}
            y={pad}
            width={iw}
            height={ih}
            fill="none"
            stroke={stroke}
            strokeWidth="2.5"
          />
          <rect
            x={pad + 7}
            y={pad + 7}
            width={iw - 14}
            height={ih - 14}
            fill="none"
            stroke={stroke}
            strokeWidth="2"
          />
        </svg>
      );
    case "stars": {
      const pts = [
        [pad, pad],
        [vw - pad, pad],
        [pad, vh - pad],
        [vw - pad, vh - pad],
        [vw / 2, pad],
        [vw / 2, vh - pad],
        [pad, vh / 2],
        [vw - pad, vh / 2],
      ];
      return (
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
          viewBox={`0 0 ${vw} ${vh}`}
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <rect
            x={pad}
            y={pad}
            width={iw}
            height={ih}
            fill="none"
            stroke={stroke}
            strokeWidth="2"
          />
          {pts.map(([cx, cy]) => {
            const starPts = Array.from({ length: 10 }, (_, k) => {
              const angle = (k * Math.PI) / 5 - Math.PI / 2;
              const r = k % 2 === 0 ? 9 : 4;
              return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
            }).join(" ");
            return (
              <polygon
                key={`star-${cx}-${cy}`}
                points={starPts}
                fill={stroke}
              />
            );
          })}
        </svg>
      );
    }
    case "hearts": {
      const positions = [
        [vw / 4, pad],
        [vw / 2, pad],
        [(3 * vw) / 4, pad],
        [vw / 4, vh - pad],
        [vw / 2, vh - pad],
        [(3 * vw) / 4, vh - pad],
        [pad, vh / 3],
        [pad, (2 * vh) / 3],
        [vw - pad, vh / 3],
        [vw - pad, (2 * vh) / 3],
      ];
      return (
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
          viewBox={`0 0 ${vw} ${vh}`}
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <rect
            x={pad}
            y={pad}
            width={iw}
            height={ih}
            fill="none"
            stroke={stroke}
            strokeWidth="2"
          />
          {positions.map(([cx, cy]) => (
            <path
              key={`heart-${cx}-${cy}`}
              d={`M${cx} ${cy + 6} Q${cx - 8} ${cy - 6} ${cx} ${cy} Q${cx + 8} ${cy - 6} ${cx} ${cy + 6} Z`}
              fill="#e07060"
            />
          ))}
        </svg>
      );
    }
    case "polka_dots": {
      const dots: number[][] = [];
      for (let x = pad + 5; x <= vw - pad; x += 22) dots.push([x, pad]);
      for (let x = pad + 5; x <= vw - pad; x += 22) dots.push([x, vh - pad]);
      for (let y = pad + 22; y <= vh - pad - 22; y += 22) dots.push([pad, y]);
      for (let y = pad + 22; y <= vh - pad - 22; y += 22)
        dots.push([vw - pad, y]);
      return (
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
          viewBox={`0 0 ${vw} ${vh}`}
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          {dots.map(([x, y]) => (
            <circle
              key={`dot-${x}-${y}`}
              cx={x}
              cy={y}
              r="4.5"
              fill="#6366f1"
            />
          ))}
        </svg>
      );
    }
    case "zigzag": {
      const topPts = Array.from({ length: 25 }, (_, i) => {
        const x = pad + i * (iw / 24);
        return `${x},${i % 2 === 0 ? pad : pad + 12}`;
      }).join(" ");
      const botPts = Array.from({ length: 25 }, (_, i) => {
        const x = pad + i * (iw / 24);
        return `${x},${i % 2 === 0 ? vh - pad : vh - pad - 12}`;
      }).join(" ");
      return (
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
          viewBox={`0 0 ${vw} ${vh}`}
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <polyline
            points={topPts}
            fill="none"
            stroke={stroke}
            strokeWidth="3"
          />
          <polyline
            points={botPts}
            fill="none"
            stroke={stroke}
            strokeWidth="3"
          />
          <line
            x1={pad}
            y1={pad}
            x2={pad}
            y2={vh - pad}
            stroke={stroke}
            strokeWidth="3"
          />
          <line
            x1={vw - pad}
            y1={pad}
            x2={vw - pad}
            y2={vh - pad}
            stroke={stroke}
            strokeWidth="3"
          />
        </svg>
      );
    }
    case "scalloped": {
      const topPath = (() => {
        const steps = 20;
        let d = `M${pad},${pad + 10}`;
        for (let i = 0; i < steps; i++) {
          const mx = pad + (i + 0.5) * (iw / steps);
          const ex = pad + (i + 1) * (iw / steps);
          d += ` Q${mx},${pad} ${ex},${pad + 10}`;
        }
        return d;
      })();
      const botPath = (() => {
        const steps = 20;
        let d = `M${pad},${vh - pad - 10}`;
        for (let i = 0; i < steps; i++) {
          const mx = pad + (i + 0.5) * (iw / steps);
          const ex = pad + (i + 1) * (iw / steps);
          d += ` Q${mx},${vh - pad} ${ex},${vh - pad - 10}`;
        }
        return d;
      })();
      return (
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
          viewBox={`0 0 ${vw} ${vh}`}
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <path d={topPath} fill="none" stroke={stroke} strokeWidth="3" />
          <path d={botPath} fill="none" stroke={stroke} strokeWidth="3" />
          <line
            x1={pad}
            y1={pad + 10}
            x2={pad}
            y2={vh - pad - 10}
            stroke={stroke}
            strokeWidth="3"
          />
          <line
            x1={vw - pad}
            y1={pad + 10}
            x2={vw - pad}
            y2={vh - pad - 10}
            stroke={stroke}
            strokeWidth="3"
          />
        </svg>
      );
    }
    case "flowers": {
      const flowerPos = [
        [pad, pad],
        [vw - pad, pad],
        [pad, vh - pad],
        [vw - pad, vh - pad],
        [vw / 3, pad],
        [(2 * vw) / 3, pad],
        [vw / 3, vh - pad],
        [(2 * vw) / 3, vh - pad],
        [pad, vh / 3],
        [pad, (2 * vh) / 3],
        [vw - pad, vh / 3],
        [vw - pad, (2 * vh) / 3],
      ];
      return (
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
          viewBox={`0 0 ${vw} ${vh}`}
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <rect
            x={pad}
            y={pad}
            width={iw}
            height={ih}
            fill="none"
            stroke="#cccccc"
            strokeWidth="1"
          />
          {flowerPos.map(([cx, cy]) => (
            <g key={`flower-${cx}-${cy}`}>
              {[0, 60, 120, 180, 240, 300].map((deg) => {
                const r = (deg * Math.PI) / 180;
                const px = cx + 8 * Math.cos(r);
                const py = cy + 8 * Math.sin(r);
                return (
                  <ellipse
                    key={deg}
                    cx={px}
                    cy={py}
                    rx="4"
                    ry="6.5"
                    transform={`rotate(${deg} ${px} ${py})`}
                    fill="#0d9488"
                  />
                );
              })}
              <circle cx={cx} cy={cy} r="3.5" fill="#FFD700" />
            </g>
          ))}
        </svg>
      );
    }
    case "bumps": {
      const bumpPath = (y: number, dir: number) => {
        const steps = 24;
        let d = `M${pad},${y}`;
        for (let i = 0; i < steps; i++) {
          const cx = pad + (i + 0.5) * (iw / steps);
          const ex = pad + (i + 1) * (iw / steps);
          d += ` Q${cx},${y + dir * 11} ${ex},${y}`;
        }
        return d;
      };
      return (
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
          viewBox={`0 0 ${vw} ${vh}`}
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <path
            d={bumpPath(pad + 7, -1)}
            fill="none"
            stroke={stroke}
            strokeWidth="3"
          />
          <path
            d={bumpPath(vh - pad - 7, 1)}
            fill="none"
            stroke={stroke}
            strokeWidth="3"
          />
          <line
            x1={pad}
            y1={pad + 7}
            x2={pad}
            y2={vh - pad - 7}
            stroke={stroke}
            strokeWidth="3"
          />
          <line
            x1={vw - pad}
            y1={pad + 7}
            x2={vw - pad}
            y2={vh - pad - 7}
            stroke={stroke}
            strokeWidth="3"
          />
        </svg>
      );
    }
    default:
      return (
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
          viewBox={`0 0 ${vw} ${vh}`}
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <rect
            x={pad}
            y={pad}
            width={iw}
            height={ih}
            fill="none"
            stroke={stroke}
            strokeWidth="4"
            rx="2"
          />
        </svg>
      );
  }
}

// ─── Crop mark border ──────────────────────────────────────────────────────────

function CropMarkBorder() {
  const markLen = 10;
  const markGap = 6;
  const color = "#1a1a1a";
  const w = markLen;
  const style: React.CSSProperties = {
    position: "absolute",
    backgroundColor: color,
  };
  return (
    <>
      <span style={{ ...style, top: markGap, left: 0, width: w, height: 1 }} />
      <span style={{ ...style, top: 0, left: markGap, width: 1, height: w }} />
      <span style={{ ...style, top: markGap, right: 0, width: w, height: 1 }} />
      <span style={{ ...style, top: 0, right: markGap, width: 1, height: w }} />
      <span
        style={{ ...style, bottom: markGap, left: 0, width: w, height: 1 }}
      />
      <span
        style={{ ...style, bottom: 0, left: markGap, width: 1, height: w }}
      />
      <span
        style={{ ...style, bottom: markGap, right: 0, width: w, height: 1 }}
      />
      <span
        style={{ ...style, bottom: 0, right: markGap, width: 1, height: w }}
      />
      <span
        style={{
          ...style,
          top: 0,
          left: "50%",
          marginLeft: -0.5,
          width: 1,
          height: w,
        }}
      />
      <span
        style={{
          ...style,
          bottom: 0,
          left: "50%",
          marginLeft: -0.5,
          width: 1,
          height: w,
        }}
      />
      <span
        style={{
          ...style,
          left: 0,
          top: "50%",
          marginTop: -0.5,
          height: 1,
          width: w,
        }}
      />
      <span
        style={{
          ...style,
          right: 0,
          top: "50%",
          marginTop: -0.5,
          height: 1,
          width: w,
        }}
      />
    </>
  );
}

// ─── Theme accent color ─────────────────────────────────────────────────────────

function getThemeAccent(theme: string): string {
  const t = theme.toLowerCase();
  if (t.includes("vehicle")) return "#2563eb";
  if (t.includes("nature")) return "#16a34a";
  if (t.includes("fantasy")) return "#7c3aed";
  if (t.includes("plants") || t.includes("plant")) return "#4CAF50";
  if (t.includes("space")) return "#6366f1";
  if (t.includes("ocean")) return "#0891b2";
  if (t.includes("dinosaur") || t.includes("dino")) return "#0d9488";
  if (t.includes("bug") || t.includes("insect")) return "#d97706";
  if (t.includes("fairy") || t.includes("tale")) return "#ec4899";
  return "#0d9488"; // teal default for animals
}

// ─── Main Professional Coloring Page Layout ───────────────────────────────────

function getThemeColorFilter(theme: string): string {
  const t = theme.toLowerCase();
  if (t.includes("vehicle"))
    return "sepia(1) saturate(3) hue-rotate(200deg) brightness(0.9)";
  if (t.includes("nature"))
    return "sepia(1) saturate(4) hue-rotate(80deg) brightness(0.85)";
  if (t.includes("fantasy"))
    return "sepia(1) saturate(3) hue-rotate(260deg) brightness(0.85)";
  if (t.includes("plants") || t.includes("plant"))
    return "sepia(1) saturate(4) hue-rotate(90deg) brightness(0.85)";
  if (t.includes("space"))
    return "sepia(1) saturate(3) hue-rotate(220deg) brightness(0.7)";
  if (t.includes("ocean"))
    return "sepia(1) saturate(4) hue-rotate(170deg) brightness(0.85)";
  if (t.includes("dinosaur") || t.includes("dino"))
    return "sepia(1) saturate(3) hue-rotate(100deg) brightness(0.85)";
  if (t.includes("bug") || t.includes("insect"))
    return "sepia(1) saturate(4) hue-rotate(50deg) brightness(0.85)";
  if (t.includes("fairy") || t.includes("tale"))
    return "sepia(1) saturate(3) hue-rotate(290deg) brightness(0.85)";
  if (t.includes("animal"))
    return "sepia(1) saturate(4) hue-rotate(10deg) brightness(0.85)";
  return "sepia(1) saturate(3) hue-rotate(30deg) brightness(0.85)";
}

// ─── Main Professional Coloring Page Layout ───────────────────────────────────

function ProfessionalColoringPage({
  page,
  metadata,
}: { page: BookPage; metadata: GeneratedBook["metadata"] }) {
  const accent = getThemeAccent(metadata.theme);
  const thickness = Math.max(1, metadata.lineThickness);
  const subjectIndex = page.subjectIndex ?? 0;
  const illustration = getColoringIllustration(
    metadata.theme,
    subjectIndex,
    thickness,
  );
  const borderStyle = page.borderStyle ?? metadata.borderStyle ?? "plain_thick";

  const colors = page.colors ?? [
    { name: "Golden Yellow", hex: "#FFD700" },
    { name: "Warm Brown", hex: "#8B4513" },
    { name: "Forest Green", hex: "#228B22" },
    { name: "Sunset Orange", hex: "#FF8C00" },
    { name: "Sandy Beige", hex: "#F5DEB3" },
  ];

  const seriesLabel = page.seriesLabel ?? "LITTLE ARTIST'S COLORING QUEST";
  const referenceLabel = page.referenceLabel ?? page.title;
  const story =
    page.story ??
    "A wonderful character lives in a colorful world full of adventure and imagination. Every day brings a new discovery and a new friend to make.";
  const instruction =
    page.instructions ??
    "USE YOUR BRIGHTEST CRAYONS TO BRING THIS PAGE TO LIFE!";

  const colorFilter = getThemeColorFilter(metadata.theme);

  return (
    <div
      style={{
        position: "relative",
        backgroundColor: "white",
        width: "100%",
        padding: "24px 18px 14px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        fontFamily: "'Bricolage Grotesque', 'Outfit', sans-serif",
        overflow: "hidden",
        minHeight: "620px",
      }}
    >
      {/* SVG border overlay — VISIBLE */}
      <SvgBorderOverlay borderStyle={borderStyle} />

      <CropMarkBorder />

      {/* Top bar: series label + page number */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 4px",
        }}
      >
        <div
          style={{
            fontSize: "8px",
            letterSpacing: "2.5px",
            color: accent,
            fontFamily: "sans-serif",
            textTransform: "uppercase",
            fontWeight: 700,
          }}
        >
          {seriesLabel}
        </div>
        <div
          style={{
            fontSize: "10px",
            color: "#9ca3af",
            fontFamily: "monospace",
            fontWeight: 600,
          }}
        >
          #{page.pageNumber}
        </div>
      </div>

      {/* Title */}
      <h2
        style={{
          textAlign: "center",
          fontSize: "22px",
          fontWeight: 900,
          color: accent,
          margin: "0",
          lineHeight: 1.2,
          textTransform: "uppercase",
          letterSpacing: "0.3px",
          fontFamily: "'Bricolage Grotesque', Impact, sans-serif",
          wordBreak: "break-word",
          textShadow: "0 1px 2px rgba(0,0,0,0.08)",
          padding: "4px 8px",
          borderBottom: `2px solid ${accent}33`,
        }}
      >
        {page.title}
      </h2>

      {/* Reference + Color Suggestions row */}
      <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
        {/* Color Reference panel — same SVG, colorized */}
        <div style={{ flexShrink: 0, width: "84px" }}>
          <div
            style={{
              fontSize: "7px",
              fontWeight: 700,
              color: accent,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              marginBottom: "3px",
              fontFamily: "sans-serif",
            }}
          >
            COLOR REF
          </div>
          {/* Colorized reference thumbnail — use AI image if available, else CSS filter */}
          {page.imageUrl ? (
            <img
              src={page.imageUrl}
              width="80"
              height="60"
              style={{
                objectFit: "cover",
                borderRadius: "6px",
                border: "1.5px solid #e5e7eb",
                display: "block",
              }}
              alt="Color reference"
            />
          ) : (
            <div
              style={{
                width: "80px",
                height: "60px",
                borderRadius: "6px",
                border: "1.5px solid #e5e7eb",
                overflow: "hidden",
                position: "relative",
                filter: colorFilter,
              }}
            >
              <div
                style={{
                  transform: "scale(0.22)",
                  transformOrigin: "top left",
                  width: "454px",
                  height: "272px",
                  pointerEvents: "none",
                }}
              >
                {illustration}
              </div>
            </div>
          )}
          <div
            style={{
              marginTop: "3px",
              background: accent,
              color: "white",
              borderRadius: "99px",
              fontSize: "7px",
              fontWeight: 700,
              textAlign: "center",
              padding: "2px 5px",
              fontFamily: "sans-serif",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              maxWidth: "80px",
            }}
          >
            {referenceLabel.length > 16
              ? `${referenceLabel.substring(0, 14)}\u2026`
              : referenceLabel}
          </div>
        </div>

        {/* Color Suggestions */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: "7px",
              fontWeight: 700,
              color: accent,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              marginBottom: "3px",
              fontFamily: "sans-serif",
            }}
          >
            COLOR SUGGESTIONS
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "3px 6px",
            }}
          >
            {colors.slice(0, 5).map((c) => (
              <div
                key={c.name}
                style={{ display: "flex", alignItems: "center", gap: "4px" }}
              >
                <div
                  style={{
                    width: "11px",
                    height: "11px",
                    borderRadius: "3px",
                    backgroundColor: c.hex,
                    border: "1px solid #d1d5db",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: "9px",
                    color: "#374151",
                    fontFamily: "sans-serif",
                    lineHeight: 1.2,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    maxWidth: "80px",
                  }}
                >
                  {c.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN Illustration zone — PRIMARY coloring area, B&W, fills most of page */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "4px 8px",
          minHeight: "240px",
          maxHeight: "320px",
          overflow: "hidden",
          border: "1.5px solid #f3f4f6",
          borderRadius: "6px",
          backgroundColor: "white",
        }}
      >
        {/* Use AI image (grayscale for coloring) or SVG illustration */}
        {page.imageUrl ? (
          <img
            src={page.imageUrl}
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain",
              filter: "grayscale(1) contrast(1.2)",
              display: "block",
            }}
            alt={page.title}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {illustration}
          </div>
        )}
      </div>

      {/* Story block */}
      <div
        style={{
          backgroundColor: "#f9fafb",
          borderRadius: "6px",
          padding: "10px 14px",
          border: "1px solid #f3f4f6",
        }}
      >
        <div
          style={{
            fontSize: "9px",
            fontWeight: 700,
            color: accent,
            textTransform: "uppercase",
            letterSpacing: "1px",
            marginBottom: "4px",
            fontFamily: "sans-serif",
          }}
        >
          Story:
        </div>
        <p
          style={{
            fontSize: "13px",
            fontStyle: "italic",
            color: "#374151",
            margin: 0,
            textAlign: "center",
            lineHeight: 1.6,
            fontFamily: "Georgia, 'Times New Roman', serif",
          }}
        >
          &ldquo;
          {story.length > 280 ? `${story.substring(0, 278)}\u2026` : story}
          &rdquo;
        </p>
      </div>

      {/* Instruction line */}
      <div
        style={{
          textAlign: "center",
          fontSize: "8px",
          letterSpacing: "1.5px",
          color: accent,
          fontFamily: "sans-serif",
          textTransform: "uppercase",
          fontWeight: 700,
          padding: "0 4px",
        }}
      >
        {instruction.toUpperCase()}
      </div>
    </div>
  );
}

// ─── Main export ───────────────────────────────────────────────────────────────

export function BookPageRenderer({ page, metadata, isForPrint }: Props) {
  const borderStyle =
    (page.borderStyle ?? metadata.borderStyle) || "plain_thick";
  const thickness = Math.max(1, metadata.lineThickness);

  // Professional coloring page layout
  if (page.type === "coloring") {
    return (
      <div
        className="book-print-page"
        style={{
          backgroundColor: "white",
          width: "100%",
          maxWidth: isForPrint ? "100%" : "500px",
          margin: "0 auto",
          fontFamily: "'Bricolage Grotesque', 'Outfit', sans-serif",
          overflow: "hidden",
        }}
      >
        <ProfessionalColoringPage page={page} metadata={metadata} />
      </div>
    );
  }

  let illustration: React.ReactNode;
  if (page.type === "cover") {
    illustration = (
      <CoverIllustration
        title={metadata.title}
        childName={metadata.childName}
        themeEmoji={metadata.themeEmoji}
      />
    );
  } else if (page.type === "certificate") {
    illustration = (
      <CertificateLayout
        childName={metadata.childName}
        title={metadata.title}
      />
    );
  } else if (page.type === "tracing") {
    illustration = <TracingIllustration thickness={thickness} />;
  } else if (page.type === "puzzle") {
    illustration = <PuzzleIllustration />;
  } else if (page.type === "stepByStep") {
    illustration = <StepByStepIllustration thickness={thickness} />;
  } else if (page.type === "shading") {
    illustration = <ShadingIllustration thickness={thickness} />;
  } else {
    illustration = <GeometricIllustration thickness={thickness} />;
  }

  const footerPrompt: Record<BookPage["type"], string> = {
    cover: "Welcome to your adventure! 🌟",
    coloring: "Color me! 🖍️",
    tracing: "Trace the lines! ✏️",
    puzzle: "Have fun solving! 🧩",
    certificate: "Amazing work! 🏆",
    stepByStep: "Follow the steps! 📐",
    shading: "Practice shading! 🎨",
  };

  return (
    <div
      className="book-print-page"
      style={{
        backgroundColor: "white",
        width: "100%",
        maxWidth: isForPrint ? "100%" : "500px",
        minHeight: isForPrint ? "100vh" : "520px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Bricolage Grotesque', 'Outfit', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <SvgBorderOverlay borderStyle={borderStyle} />

      {/* Page header */}
      {page.type !== "cover" && (
        <div
          style={{
            padding: "20px 20px 10px",
            borderBottom: "1px dashed #e5e7eb",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontSize: `${Math.max(12, metadata.fontSize * 0.6)}px`,
              fontWeight: 800,
              color: "#1a1a1a",
              margin: 0,
              lineHeight: 1.3,
              fontFamily: "'Bricolage Grotesque', sans-serif",
            }}
          >
            {page.title}
          </h2>
          <p
            style={{
              fontSize: "11px",
              color: "#6b7280",
              margin: "4px 0 0",
              fontFamily: "sans-serif",
            }}
          >
            {page.instructions}
          </p>
        </div>
      )}

      {/* Illustration zone — fills most of page */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: page.type === "cover" ? "24px" : "16px",
          minHeight: "240px",
        }}
      >
        {illustration}
      </div>

      {/* Page footer */}
      <div
        style={{
          padding: "10px 16px",
          borderTop: "1px dashed #e5e7eb",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontSize: "11px",
            color: "#9ca3af",
            fontStyle: "italic",
            fontFamily: "sans-serif",
          }}
        >
          {footerPrompt[page.type]}
        </span>
        <span
          style={{
            fontSize: "11px",
            color: "#9ca3af",
            fontFamily: "monospace",
          }}
        >
          Page {page.pageNumber}
        </span>
      </div>
    </div>
  );
}
