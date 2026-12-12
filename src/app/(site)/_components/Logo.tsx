import type { CSSProperties } from 'react'
import { useId } from 'react'

/* The Pibyte logo, rebuilt in vector from the brand file (a 1320 × 1261
   PNG, gold #FFDA88 on black) and drawn in the current colour, so a room's
   ink colours it. Coordinates are that file's pixels, so the pieces line
   up exactly as they do there; each piece's viewBox crops it.

   The mark: three inverted equilateral triangles round a dot. The middle
   and inner ones are concentric with the dot; the outer one sits a little
   higher, its sides a little steeper, and they fade out from the top
   (measured along the file's own edges). The wordmark, "piByte™", is a
   trace of the file's letters, one path per glyph so the opening can move
   them one by one. Both were checked against the file: under 1.1% of lit
   pixels differ, all at anti-aliased edges. */

const AXIS = 616.12
/* The outer triangle: its top corners and how far its sides run. */
const OUT = { x: 101.63, y: 57.11, slope: 0.5893, end: 630 }
const OUT_END = OUT.x + OUT.slope * (OUT.end - OUT.y)
export const MARK_PATHS = {
  outer: `M${OUT_END.toFixed(1)} ${OUT.end}L${OUT.x} ${OUT.y}H${(2 * AXIS - OUT.x).toFixed(2)}L${(2 * AXIS - OUT_END).toFixed(1)} ${OUT.end}`,
  middle: 'M216.93 116.5H1015.32L616.13 808.82Z',
  inner: 'M326.92 180.5H905.33L616.12 681.89Z',
}
export const MARK_DOT = { cx: 616.13, cy: 347.13, r: 53.88 }
const STROKE = { outer: 14.5, middle: 14.75, inner: 14.75 }
/* How the outer sides fade, top to bottom: offset and opacity. */
const FADE: [number, number][] = [[0, 1], [0.217, 0.7], [0.427, 0.455], [0.637, 0.26], [0.847, 0.09], [1, 0]]

export const MARK_BOX = '86 46 1060 780'
export const WORD_BOX = '86 863 1091 360'
export const WORD_BOX_TM = '86 863 1137 360'
export const LOCKUP_BOX = '86 46 1137 1178'

export const GLYPHS = {
  pi: 'M355.7 871.4C339.4 877.5 332.5 895.1 340.6 910.1C353.8 934.3 391 924.7 391 896.9C391 879.2 371.9 865.3 355.7 871.4M168.5 941.9C154.6 945 150.4 947 139.8 955.2L132 961.1 132 957.2C132 955 131.7 951.2 131.4 948.6L130.7 944 109.4 944L88 944 88 1075.5L88 1207 112.8 1207L137.7 1207 138.3 1179.3C138.7 1164 139 1142.2 139 1130.8C139 1118 139.4 1110 140 1110C140.5 1110 147 1112.7 154.4 1116C167.5 1121.8 168.2 1122 180.7 1123C204.1 1125 224.2 1118.3 242.6 1102.6C269.9 1079.1 281.3 1038.8 270.6 1003.5L268.2 995.5 273.1 993.3C281.3 989.5 299.6 987.7 315.8 989C323.3 989.6 329.5 990.2 329.7 990.4C329.8 990.5 325 1019 319 1053.6C306.7 1124 306.3 1128.5 311.6 1139.2C317.2 1150.4 324.9 1154.5 342.5 1155.6C369.6 1157.2 390.9 1142.9 395 1120.1C395.6 1116.6 395.9 1113.6 395.6 1113.3C395.4 1113 392.4 1114.7 389.1 1117C373.9 1127.2 361.8 1128.6 355.7 1120.7L353.1 1117.3 365.6 1037.5C372.4 993.6 377.9 957.6 377.8 957.5C377.6 957.3 368.7 956.3 358 955.1C315.7 950.5 284.2 952.6 258.3 961.7L248.1 965.2 240.3 958.7C220 941.8 194.9 936 168.5 941.9M169.1 984.6C144.7 991.1 129.1 1018.6 135.5 1043.4C146.2 1084.2 197.6 1093.4 220.2 1058.5C231.4 1041.2 230.6 1018.1 218.2 1001.7C206.7 986.7 187 979.8 169.1 984.6',
  B: 'M488 1038L488 1154 551.1 1154L614.1 1154 626.3 1150.9C649.1 1145.2 663 1134.3 671.1 1116.2C673.2 1111.4 675.2 1105.3 675.5 1102.5C676.6 1094 674.3 1073.7 671.5 1066.9C666.3 1054 653.8 1043.7 639.4 1040.5C634.4 1039.3 630.6 1037.8 629.1 1036.4L626.7 1034.2 634.1 1032C658.5 1024.7 670 1009.3 670 983.5C670 970.2 668 962.3 662.2 952.3C654.2 938.7 644.4 932 624.3 926.1L610.5 922 549.2 922L488 922 488 1038M547.8 958.7L532 959.1 532 971.9C532 978.9 532.3 992.2 532.7 1001.3L533.3 1018 567 1018L600.7 1018 608.1 1015C612.2 1013.3 616.3 1010.9 617.3 1009.7C624.5 1001 624.8 1000.3 625.4 991.2C626.2 980.6 625.4 977.4 619.8 970.5C614.6 964.1 609.8 961.4 600.2 959.5C593 958 588.8 958 547.8 958.7M549.3 1054.7L532 1055 532 1068.8C532 1076.3 532.3 1090.3 532.7 1099.8L533.3 1117 569.5 1117C609.3 1117 612.2 1116.6 621.3 1110.3C629.3 1104.7 634.3 1087.9 631.1 1077.2C629.5 1071.8 621.9 1062.5 616.9 1059.6C606.8 1054 604.2 1053.8 549.3 1054.7',
  y: 'M698 990.3C698.4 991.5 713 1027.2 730.4 1069.7C747.8 1112.2 762 1147.9 762 1149.2C762 1150.5 755.1 1167 746.7 1186L731.4 1220.5 737.4 1220.8C740.8 1220.9 750.5 1220.7 759 1220.3L774.4 1219.5 822.7 1104C849.3 1040.5 871 988.4 871 988.3C871 988.1 861.1 988 849.1 988L827.2 988 822.2 1000.8C819.5 1007.8 810.1 1032.1 801.4 1054.7C787.4 1091 784 1098.9 784 1095C784 1093.7 744.9 990.7 744.1 989.9C743.8 989.5 733.1 989 720.3 988.7L697.1 988.2 698 990.3',
  t: 'M910 964.4L910 986.7 905.4 987.4C902.8 987.7 897.6 988 893.9 988L887 988 887 1006.4L887 1024.8 898.5 1025.5L910 1026.2 910 1063.6C910 1108.8 911 1116.8 918.6 1130.2C926 1143.3 934.4 1149.2 950.7 1153.1C959.6 1155.2 960.6 1155.2 982.3 1153.4L989 1152.8 989 1134.9L989 1117 977.4 1117C966.2 1117 965.7 1116.9 961.5 1114C953.1 1108.2 953 1107.5 953 1064L953 1026.2 971 1025.5L989 1024.8 989 1006.4L989 988 977.8 988C971.6 988 963.5 987.7 959.8 987.3L953 986.7 953 964.4L953 942 931.5 942L910 942 910 964.4',
  e: 'M1086 987C1061.7 988.3 1040 1000.6 1026 1021C1020.7 1028.8 1013.4 1052.2 1012.6 1064.4C1010.9 1088.7 1019.9 1116 1034.8 1131.5C1048.2 1145.5 1059.6 1151.5 1079.5 1155C1108.5 1160.2 1139.7 1151.5 1157.3 1133.3C1160.9 1129.5 1171.2 1113.9 1170.6 1113.2C1170.3 1112.9 1145.9 1105.7 1136.4 1103.1C1133.1 1102.2 1132.8 1102.3 1129.7 1106.5C1120.6 1118.7 1097.9 1123.9 1081.9 1117.4C1071.6 1113.3 1061.1 1102 1059.6 1093.5C1059.2 1091.3 1058.7 1088.8 1058.4 1087.9C1058 1086.4 1063 1086.2 1114.9 1085.5L1171.8 1084.8 1172.4 1080.6C1175.1 1060.2 1173.9 1048.7 1167.1 1032.5C1158.7 1012.4 1146.2 1000 1126.5 992.2C1118.1 988.9 1104.6 985.9 1099.5 986.2C1097.9 986.3 1091.8 986.6 1086 987M1086 1022.4C1079.6 1024.2 1074.3 1027.8 1068 1034.7C1062.1 1041 1056.8 1052.2 1058.6 1054C1059.3 1054.7 1072.4 1054.9 1093.6 1054.8L1127.5 1054.5 1127.8 1051.4C1128.2 1047.7 1123.4 1036.9 1119.6 1032.7C1115.3 1028.1 1105.9 1023.2 1098.9 1022.1C1091.4 1020.8 1091.8 1020.8 1086 1022.4',
  tm: 'M1187 949.5C1187 950.4 1187.9 951 1189.5 951C1191.8 951 1191.9 951.4 1192.2 957.2C1192.4 962.2 1192.8 963.5 1194.3 963.8C1195.8 964.1 1196 963.3 1196 957.6L1196 951 1199.1 951C1201.1 951 1202 950.6 1201.8 949.8C1201.1 947.7 1187 947.5 1187 949.5M1203.4 949.4C1202.2 952.7 1203.5 963.5 1205.2 963.8C1206.6 964.1 1206.9 963.2 1207.2 959.3L1207.5 954.5 1208.8 958.8C1210.3 963.9 1213.5 964.6 1215 960.3C1217.4 953.7 1218 953.3 1217.8 958.5C1217.6 962.5 1217.9 963.6 1219.3 963.8C1220.8 964.1 1221 963.2 1221 956L1221 947.9 1218.4 948.2C1216.1 948.5 1215.5 949.3 1214 954L1212.3 959.5 1210.6 953.8C1209.1 948.8 1208.5 948 1206.4 948C1205 948 1203.7 948.6 1203.4 949.4',
} as const
export type Glyph = keyof typeof GLYPHS

/* The mark's shapes, for an <svg> or <g> of the caller's. `weight`
   thickens the lines (and the dot a little) where the mark is drawn small,
   so they stay a pixel wide or more; 1 is the logo as drawn. */
export function MarkShapes({ weight = 1 }: { weight?: number }) {
  const id = useId()
  const fade = `mk-fade${id.replace(/[^a-zA-Z0-9_-]/g, '')}`
  return (
    <g className="mk">
      <defs>
        <linearGradient id={fade} gradientUnits="userSpaceOnUse" x1="0" y1={OUT.y} x2="0" y2={OUT.end - 2}>
          {FADE.map(([o, a]) => (
            <stop key={o} offset={o} stopColor="currentColor" stopOpacity={a} />
          ))}
        </linearGradient>
      </defs>
      <g fill="none" strokeLinejoin="miter" strokeMiterlimit={4}>
        <path className="mk-outer" pathLength={1} d={MARK_PATHS.outer} stroke={`url(#${fade})`} strokeWidth={STROKE.outer * weight} />
        <path className="mk-middle" pathLength={1} d={MARK_PATHS.middle} stroke="currentColor" strokeWidth={STROKE.middle * weight} />
        <path className="mk-inner" pathLength={1} d={MARK_PATHS.inner} stroke="currentColor" strokeWidth={STROKE.inner * weight} />
      </g>
      <circle className="mk-dot" cx={MARK_DOT.cx} cy={MARK_DOT.cy} r={MARK_DOT.r * Math.min(weight, 1.25)} fill="currentColor" />
    </g>
  )
}

/* The mark on its own: the header, footer, 404 and admin. */
export function Mark({ weight = 1, className = 'mark' }: { weight?: number; className?: string }) {
  return (
    <svg className={className} viewBox={MARK_BOX} aria-hidden="true">
      <MarkShapes weight={weight} />
    </svg>
  )
}

/* The wordmark's glyphs, for an <svg> or <g> of the caller's. Each carries
   its index as --i, for the opening. */
export function WordShapes({ tm = false }: { tm?: boolean }) {
  const names = (Object.keys(GLYPHS) as Glyph[]).filter((g) => tm || g !== 'tm')
  return (
    <g className="wm" fill="currentColor" fillRule="evenodd">
      {names.map((g, i) => (
        <path className={`wm-g wm-${g}`} style={{ '--i': i } as CSSProperties} d={GLYPHS[g]} key={g} />
      ))}
    </g>
  )
}

/* "piByte", with the ™ where it is drawn large enough to read. */
export function Wordmark({ tm = false, className = 'wordmark' }: { tm?: boolean; className?: string }) {
  return (
    <svg className={className} viewBox={tm ? WORD_BOX_TM : WORD_BOX} aria-hidden="true">
      <WordShapes tm={tm} />
    </svg>
  )
}

/* The logo as in the brand file: the mark over the wordmark. */
export function Lockup({ className = 'lockup' }: { className?: string }) {
  return (
    <svg className={className} viewBox={LOCKUP_BOX} aria-hidden="true">
      <MarkShapes />
      <WordShapes tm />
    </svg>
  )
}
