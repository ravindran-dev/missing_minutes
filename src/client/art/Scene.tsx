// Original line-and-wash illustrations, drawn in a 400x300 space that hotspot coordinates share.
import type { JSX } from 'react';

const C = {
  ink: '#101313',
  night: '#191C1C',
  wall: '#262d2b',
  wall2: '#2f3b35',
  forest: '#344B40',
  gold: '#C7A66A',
  goldDim: '#8d7547',
  red: '#A94E46',
  parch: '#EADDC2',
  paper: '#F5EFE3',
  wood: '#5a4331',
  wood2: '#755a41',
  steel: '#55615f',
};

const Room = ({
  wall,
  floor,
  line = 210,
}: {
  wall: string;
  floor: string;
  line?: number;
}) => (
  <>
    <rect width="400" height="300" fill={wall} />
    <rect y={line} width="400" height={300 - line} fill={floor} />
    <path d={`M0 ${line}H400`} stroke={C.ink} strokeWidth="3" />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
      <path
        key={i}
        d={`M${i * 50} ${line}L${(i - 4) * 110 + 200} 300`}
        stroke={C.ink}
        opacity=".35"
      />
    ))}
  </>
);

const Lamp = ({ x, y, r = 120 }: { x: number; y: number; r?: number }) => (
  <circle cx={x} cy={y} r={r} fill="url(#lamp)" />
);

const Paper = ({
  x,
  y,
  w,
  h,
  tilt = 0,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  tilt?: number;
}) => (
  <g transform={`rotate(${tilt} ${x + w / 2} ${y + h / 2})`}>
    <rect x={x} y={y} width={w} height={h} fill={C.paper} stroke={C.ink} />
    {[1, 2, 3].map((i) => (
      <path
        key={i}
        d={`M${x + 3} ${y + (h / 4) * i}h${w - 8}`}
        stroke={C.steel}
        strokeWidth=".8"
      />
    ))}
  </g>
);

const Clock = ({
  x,
  y,
  r,
  h,
  m,
}: {
  x: number;
  y: number;
  r: number;
  h: number;
  m: number;
}) => (
  <g>
    <circle
      cx={x}
      cy={y}
      r={r}
      fill={C.parch}
      stroke={C.goldDim}
      strokeWidth="4"
    />
    <path
      d={`M${x} ${y}L${x + Math.sin(h) * r * 0.5} ${y - Math.cos(h) * r * 0.5}`}
      stroke={C.ink}
      strokeWidth="3"
    />
    <path
      d={`M${x} ${y}L${x + Math.sin(m) * r * 0.75} ${y - Math.cos(m) * r * 0.75}`}
      stroke={C.ink}
      strokeWidth="2"
    />
    <circle cx={x} cy={y} r="2" fill={C.red} />
  </g>
);

const gallery = () => (
  <>
    <Room wall={C.wall2} floor="#4a3a2b" line={205} />
    {[24, 108, 192, 276, 360].map((x) => (
      <path
        key={x}
        d={`M${x} 8V196`}
        stroke={C.ink}
        opacity=".25"
        strokeWidth="2"
      />
    ))}
    <g stroke={C.ink} strokeWidth="3">
      <path d="M250 130V60q32-52 64 0v70z" fill="#1a2738" />
      <path d="M282 24V130M250 82h64" />
    </g>
    {[258, 268, 296, 304].map((x, i) => (
      <path key={x} d={`M${x} ${48 + i * 9}l-5 14`} stroke={C.steel} />
    ))}
    <path d="M262 126l14-5 5 6-17 3z" fill="#b7a184" />
    <g stroke={C.goldDim} strokeWidth="4" fill={C.forest}>
      <rect x="104" y="46" width="64" height="80" />
    </g>
    <circle cx="136" cy="76" r="13" fill="#b99a7c" />
    <path d="M116 124q20-44 40 0z" fill={C.night} />
    <rect x="112" y="132" width="48" height="9" fill={C.gold} />
    <rect
      x="24"
      y="108"
      width="48"
      height="84"
      fill="#3c4745"
      stroke={C.ink}
      strokeWidth="3"
    />
    <path d="M48 108v84" stroke={C.ink} />
    <rect
      x="34"
      y="140"
      width="28"
      height="26"
      rx="3"
      fill={C.parch}
      stroke={C.ink}
    />
    <circle cx="48" cy="153" r="8" fill="none" stroke={C.red} strokeWidth="3" />
    <Lamp x={200} y={150} />
    <path
      d="M168 192h64l9 62h-82z"
      fill={C.wood}
      stroke={C.ink}
      strokeWidth="3"
    />
    <path
      d="M166 190v-54h68v54z"
      fill="#bcd3cf"
      fillOpacity=".16"
      stroke={C.parch}
      strokeWidth="2"
    />
    <path d="M178 186q22-17 44 0z" fill={C.red} stroke={C.ink} />
    <path d="M172 142l16 34" stroke={C.paper} opacity=".5" strokeWidth="3" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <circle
        key={i}
        cx={78 + i * 19}
        cy={276 - i * 12}
        r="2.600"
        fill={C.parch}
        opacity=".75"
      />
    ))}
    {[0, 1, 2].map((i) => (
      <ellipse
        key={i}
        cx={100 + i * 28}
        cy={261 - i * 17}
        rx="9"
        ry="4"
        fill={C.ink}
        opacity=".35"
        transform={`rotate(-32 ${100 + i * 28} ${261 - i * 17})`}
      />
    ))}
    <path
      d="M296 256l64-20"
      stroke={C.gold}
      strokeWidth="9"
      strokeLinecap="round"
    />
    <circle
      cx="362"
      cy="235"
      r="9"
      fill={C.gold}
      stroke={C.ink}
      strokeWidth="2"
    />
    <ellipse
      cx="292"
      cy="258"
      rx="8"
      ry="13"
      fill={C.goldDim}
      transform="rotate(70 292 258)"
    />
    <path d="M298 262q24 22 62 8" stroke={C.red} strokeWidth="4" fill="none" />
    <path
      d="M338 152h38l-6 40h-26z"
      fill={C.wood2}
      stroke={C.ink}
      strokeWidth="2"
    />
    <Paper x={346} y={146} w={18} h={20} tilt={14} />
    <path
      d="M18 218h98v10H18zM26 228v46M106 228v46"
      fill={C.wood}
      stroke={C.wood}
      strokeWidth="6"
    />
    <Paper x={46} y={206} w={34} h={18} tilt={-6} />
    <rect x="88" y="202" width="14" height="16" fill={C.parch} stroke={C.ink} />
  </>
);

const train = () => (
  <>
    <Room wall="#3a2f2b" floor="#2a2322" line={248} />
    <rect y="24" width="400" height="8" fill={C.goldDim} />
    {[28, 236].map((x) => (
      <g key={x}>
        <rect
          x={x}
          y="76"
          width="84"
          height="72"
          rx="12"
          fill="#101a28"
          stroke={C.gold}
          strokeWidth="4"
        />
        <circle cx={x + 66} cy="98" r="4" fill={C.red} />
      </g>
    ))}
    <path
      d="M262 108l6 12 13 1-10 9 3 13-12-7-11 7 3-13-10-9 13-1z"
      fill="none"
      stroke={C.parch}
      opacity=".7"
    />
    <Lamp x={170} y={120} />
    <path
      d="M120 40h180M130 40v36M290 40v36"
      stroke={C.gold}
      strokeWidth="4"
      fill="none"
    />
    <rect
      x="158"
      y="42"
      width="66"
      height="30"
      rx="4"
      fill={C.wood2}
      stroke={C.ink}
      strokeWidth="3"
    />
    <path
      d="M180 42v-8h22v8M170 42v30M212 42v30"
      stroke={C.ink}
      strokeWidth="3"
      fill="none"
    />
    <path d="M188 72l4 20" stroke={C.parch} />
    <Paper x={186} y={88} w={16} h={11} tilt={20} />
    <circle cx="96" cy="92" r="4" fill={C.gold} />
    <path
      d="M96 94l-22 20 6 66h36l4-64z"
      fill="#7d8184"
      stroke={C.ink}
      strokeWidth="3"
    />
    <path d="M96 100v78M86 104l10 16 10-16" stroke={C.ink} fill="none" />
    <path
      d="M118 150q50-30 70-52"
      stroke="#7d8184"
      strokeWidth="6"
      fill="none"
    />
    <path
      d="M128 164h72v70h-72zM128 234h96v14h-96z"
      fill={C.red}
      stroke={C.ink}
      strokeWidth="3"
    />
    <Paper x={152} y={208} w={34} h={15} tilt={-8} />
    <path
      d="M216 212h66v6h-66zM248 218v30"
      fill={C.wood}
      stroke={C.wood}
      strokeWidth="5"
    />
    <ellipse cx="240" cy="209" rx="20" ry="4" fill={C.paper} />
    <path d="M229 189h22l-3 18h-16z" fill={C.paper} stroke={C.ink} />
    <path d="M251 193q9 2 0 9" stroke={C.paper} fill="none" strokeWidth="2" />
    <path d="M232 190h9" stroke="#8a3d63" strokeWidth="3" />
    <rect
      x="334"
      y="94"
      width="38"
      height="54"
      fill={C.wood2}
      stroke={C.ink}
      strokeWidth="2"
    />
    <Paper x={339} y={104} w={28} h={38} />
    <path
      d="M300 222h46l6 40h-58z"
      fill="#a89572"
      stroke={C.ink}
      strokeWidth="3"
    />
    <path
      d="M308 222q15-30 30 0"
      stroke={C.parch}
      strokeWidth="3"
      fill="none"
    />
    <path d="M316 204l10 6m0-6l-10 6" stroke={C.red} strokeWidth="2" />
    <Paper x={316} y={212} w={14} h={18} tilt={12} />
  </>
);

const kitchen = () => (
  <>
    <Room wall="#4d5a4e" floor="#6b5844" line={216} />
    {Array.from({ length: 14 }, (_, i) => (
      <path key={i} d={`M${i * 30} 40V140`} stroke={C.parch} opacity=".07" />
    ))}
    <rect
      x="124"
      y="36"
      width="96"
      height="56"
      fill="#9db7bd"
      stroke={C.parch}
      strokeWidth="5"
    />
    <path d="M172 36v56" stroke={C.parch} strokeWidth="3" />
    <Lamp x={214} y={100} />
    <path
      d="M20 134h280v14H20z"
      fill={C.parch}
      stroke={C.ink}
      strokeWidth="2"
    />
    <path
      d="M30 148h96v68H30zM236 148h64v68h-64z"
      fill={C.forest}
      stroke={C.ink}
      strokeWidth="2"
    />
    <ellipse cx="214" cy="130" rx="42" ry="8" fill={C.paper} stroke={C.ink} />
    <path
      d="M190 129q14-8 26 1t22-2"
      stroke="#e2c44f"
      strokeWidth="4"
      fill="none"
    />
    <rect
      x="62"
      y="84"
      width="28"
      height="48"
      rx="4"
      fill={C.ink}
      stroke={C.parch}
    />
    <rect x="66" y="90" width="20" height="30" fill="#d9bc58" />
    <path
      d="M126 184h50v8h-50zM130 192v52M172 192v52M130 184v-40M130 156h22"
      stroke={C.wood2}
      strokeWidth="7"
      fill={C.wood2}
    />
    {[146, 158, 166].map((x, i) => (
      <circle key={x} cx={x} cy={181 + (i % 2) * 3} r="2.400" fill={C.paper} />
    ))}
    <path
      d="M178 244q60 8 130 4"
      stroke={C.parch}
      strokeDasharray="3 6"
      fill="none"
      opacity=".6"
    />
    <ellipse
      cx="330"
      cy="252"
      rx="34"
      ry="14"
      fill={C.steel}
      stroke={C.ink}
      strokeWidth="3"
    />
    <circle cx="330" cy="247" r="5" fill="#e0a33c" />
    <path d="M314 118h46" stroke={C.wood} strokeWidth="6" />
    <rect
      x="322"
      y="78"
      width="28"
      height="38"
      rx="9"
      fill={C.paper}
      stroke={C.ink}
      strokeWidth="2"
    />
    <circle cx="336" cy="90" r="5" fill={C.steel} />
    <path d="M348 78l10-16" stroke={C.ink} strokeWidth="3" />
    <ellipse
      cx="66"
      cy="256"
      rx="48"
      ry="19"
      fill={C.red}
      stroke={C.ink}
      strokeWidth="3"
    />
    <ellipse cx="66" cy="250" rx="30" ry="14" fill="#c8935a" />
    <circle cx="48" cy="244" r="13" fill="#c8935a" />
    <path d="M38 236l-5 18 11-7z" fill="#8c5a30" />
    <path d="M44 243h6" stroke={C.ink} strokeWidth="2" />
    <circle cx="42" cy="251" r="3" fill="#e2c44f" />
    <path d="M80 266l14 4" stroke={C.paper} strokeWidth="4" />
  </>
);

const station = () => (
  <>
    <rect width="400" height="300" fill="#1f2827" />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M${i * 133} 0V300`} stroke={C.ink} strokeWidth="5" />
    ))}
    <path d="M0 40H400M0 270H400" stroke={C.steel} strokeWidth="6" />
    <circle
      cx="338"
      cy="78"
      r="36"
      fill="#0b121e"
      stroke={C.steel}
      strokeWidth="7"
    />
    {[
      [322, 62],
      [352, 70],
      [330, 98],
      [356, 92],
      [316, 84],
    ].map(([x, y]) => (
      <circle key={`${x}`} cx={x} cy={y} r="1.400" fill={C.paper} />
    ))}
    <path
      d="M324 90q14 6 26-14M343 74l-8-10"
      stroke={C.gold}
      strokeWidth="3"
      fill="none"
    />
    <Lamp x={200} y={100} />
    <rect
      x="130"
      y="62"
      width="140"
      height="86"
      rx="8"
      fill="#0e1a17"
      stroke={C.gold}
      strokeWidth="3"
    />
    <path
      d="M142 92h22l8-16 10 34 10-26 8 8h58"
      stroke="#9fd0ae"
      strokeWidth="2"
      fill="none"
    />
    <path d="M142 122h92M142 134h60" stroke="#9fd0ae" opacity=".6" />
    <rect
      x="22"
      y="62"
      width="62"
      height="56"
      fill={C.parch}
      stroke={C.ink}
      strokeWidth="3"
    />
    <path
      d="M30 100h10l4-1 3-30 4 31h25"
      stroke={C.red}
      strokeWidth="2"
      fill="none"
    />
    <rect
      x="22"
      y="152"
      width="68"
      height="104"
      fill={C.steel}
      stroke={C.ink}
      strokeWidth="3"
    />
    {[166, 190, 214, 236].map((y) => (
      <g key={y}>
        <rect x="30" y={y} width="52" height="14" fill={C.ink} />
        <circle
          cx="72"
          cy={y + 7}
          r="3"
          fill={y === 190 ? '#e0a33c' : '#7ea886'}
        />
      </g>
    ))}
    <path
      d="M306 178h74v44h-74z"
      fill="#0e1a17"
      stroke={C.steel}
      strokeWidth="4"
    />
    <path d="M314 190h50M314 200h58M314 210h34" stroke="#9fd0ae" />
    <path d="M296 230h94l6 12H290z" fill={C.steel} />
    <path
      d="M122 214h78v58h-78z"
      fill="#38302a"
      stroke={C.ink}
      strokeWidth="3"
    />
    <path
      d="M146 232a14 14 0 0128 0v10h-7v-10M146 232v10h7"
      stroke={C.parch}
      strokeWidth="3"
      fill="none"
    />
    <Paper x={140} y={248} w={42} h={17} tilt={-4} />
    <rect
      x="228"
      y="204"
      width="70"
      height="58"
      fill={C.wood2}
      stroke={C.ink}
      strokeWidth="2"
    />
    <Paper x={236} y={212} w={24} h={30} tilt={-7} />
    <Paper x={264} y={218} w={26} h={32} tilt={6} />
  </>
);

const clockshop = () => (
  <>
    <Room wall="#3b342d" floor="#46372a" line={256} />
    <path
      d="M118 30h164v188H118z"
      fill="#232a2d"
      stroke={C.wood2}
      strokeWidth="8"
    />
    <path d="M200 30v30M118 190h164" stroke={C.wood2} strokeWidth="4" />
    <Lamp x={200} y={112} />
    <path
      d="M158 170v-62q42-60 84 0v62z"
      fill={C.wood}
      stroke={C.ink}
      strokeWidth="3"
    />
    <Clock x={200} y={112} r={30} h={2.1} m={0.7} />
    <path
      d="M170 84a40 40 0 00-12 30m0 0l-6-10m6 10l9-7"
      stroke={C.red}
      strokeWidth="3"
      fill="none"
    />
    <Clock x={146} y={168} r={14} h={2.1} m={0.75} />
    <Clock x={258} y={168} r={14} h={2.1} m={0.75} />
    <path d="M340 44v-18" stroke={C.steel} strokeWidth="4" />
    <Clock x={340} y={70} r={26} h={2.15} m={0.74} />
    <rect
      x="324"
      y="146"
      width="46"
      height="52"
      rx="4"
      fill={C.paper}
      stroke={C.ink}
      strokeWidth="2"
    />
    <rect x="331" y="154" width="32" height="14" fill="#1b2b22" />
    <path
      d="M335 161h24"
      stroke="#9fd0ae"
      strokeWidth="3"
      strokeDasharray="4 2"
    />
    <circle cx="60" cy="98" r="5" fill={C.gold} />
    <path
      d="M46 104h28l4 22 10 74H32l10-74z"
      fill={C.forest}
      stroke={C.ink}
      strokeWidth="3"
    />
    <path d="M44 158h32v22H44z" fill="none" stroke={C.gold} strokeWidth="2" />
    <ellipse cx="60" cy="156" rx="9" ry="4" fill={C.steel} />
    <path
      d="M20 236h360v14H20z"
      fill={C.wood2}
      stroke={C.ink}
      strokeWidth="2"
    />
    <path d="M112 200v36" stroke={C.steel} strokeWidth="2" />
    <Paper x={96} y={214} w={32} h={20} tilt={-9} />
    <Paper x={100} y={222} w={30} h={14} tilt={7} />
    <path
      d="M256 236q16-14 32 0 16-14 32 0v-10q-16-13-32 0-16-13-32 0z"
      fill={C.paper}
      stroke={C.ink}
    />
  </>
);

const concert = () => (
  <>
    <Room wall="#2a1d1f" floor="#5b4128" line={112} />
    {Array.from({ length: 9 }, (_, i) => (
      <path
        key={i}
        d={`M${i * 50} 0q16 56 0 112`}
        stroke={C.red}
        strokeWidth="9"
        opacity=".4"
        fill="none"
      />
    ))}
    <path d="M28 76h58v46H28z" fill={C.steel} stroke={C.ink} strokeWidth="3" />
    <path
      d="M34 100l6-8 6 14 7-20 7 22 6-8h14"
      stroke="#9fd0ae"
      fill="none"
      strokeWidth="2"
    />
    {[130, 168, 232, 270, 308].map((x, i) => (
      <g key={x} opacity=".85">
        <circle cx={x} cy={98 - (i % 2) * 8} r="9" fill={C.ink} />
        <path d={`M${x - 15} ${132 - (i % 2) * 8}q15-34 30 0z`} fill={C.ink} />
        <path
          d={`M${x - 18} ${100}l36 18`}
          stroke={C.parch}
          strokeWidth="1.500"
        />
      </g>
    ))}
    <Lamp x={200} y={170} />
    <path
      d="M176 128h48l-5 30h-38z"
      fill={C.paper}
      stroke={C.ink}
      strokeWidth="2"
    />
    <path
      d="M182 136h36M181 142h38M183 148h34"
      stroke={C.ink}
      strokeWidth=".8"
    />
    <path d="M200 158v40" stroke={C.gold} strokeWidth="3" />
    <path
      d="M160 214h80l8 24h-96z"
      fill={C.wood}
      stroke={C.gold}
      strokeWidth="2"
    />
    <path d="M178 212l30-8" stroke={C.paper} strokeWidth="2" />
    <circle cx="219" cy="223" r="4" fill="#d9e3e6" />
    <path d="M262 236v-56" stroke={C.steel} strokeWidth="3" />
    <rect
      x="255"
      y="170"
      width="14"
      height="24"
      rx="7"
      fill={C.ink}
      stroke={C.parch}
    />
    <path
      d="M84 168h38v24H84zM103 192v34"
      stroke={C.gold}
      strokeWidth="2"
      fill={C.paper}
    />
    <path
      d="M58 214q22-30 16 14t-24 6zM70 200l22-40"
      stroke={C.ink}
      strokeWidth="3"
      fill={C.wood2}
    />
    <path d="M40 176l76-12" stroke={C.parch} strokeWidth="2" />
    <rect
      x="312"
      y="218"
      width="56"
      height="34"
      rx="4"
      fill="#38403c"
      stroke={C.ink}
      strokeWidth="3"
    />
    <path d="M326 218v-9h28v9" stroke={C.ink} strokeWidth="3" fill="none" />
    <Paper x={324} y={228} w={26} h={16} tilt={-10} />
    <path
      d="M24 300v-44q42-26 84 0v44z"
      fill={C.red}
      stroke={C.ink}
      strokeWidth="3"
    />
    <rect x="50" y="248" width="32" height="20" rx="3" fill={C.ink} />
    <circle cx="66" cy="258" r="6" fill={C.steel} />
  </>
);

const postoffice = () => (
  <>
    <Room wall="#394a42" floor="#4c3b2c" line={228} />
    <Clock x={200} y={52} r={24} h={3.1} m={6.2} />
    <rect
      x="30"
      y="56"
      width="70"
      height="62"
      fill="#9a784e"
      stroke={C.wood}
      strokeWidth="5"
    />
    <Paper x={38} y={66} w={24} h={30} tilt={-5} />
    <Paper x={68} y={72} w={24} h={34} tilt={4} />
    {[0, 1, 2].map((r) =>
      [0, 1, 2, 3].map((c) => (
        <rect
          key={`${r}${c}`}
          x={124 + c * 38}
          y={88 + r * 18}
          width="34"
          height="14"
          fill={C.wood}
          stroke={C.ink}
        />
      ))
    )}
    <path d="M308 128h60" stroke={C.wood2} strokeWidth="6" />
    <rect
      x="310"
      y="96"
      width="52"
      height="30"
      rx="6"
      fill={C.red}
      stroke={C.ink}
      strokeWidth="2"
    />
    <circle cx="324" cy="111" r="8" fill={C.parch} />
    <path d="M338 106h18M338 112h18M350 96l12-18" stroke={C.ink} />
    <Lamp x={196} y={180} />
    <path
      d="M70 196h262v14H70z"
      fill={C.wood2}
      stroke={C.ink}
      strokeWidth="2"
    />
    <path d="M84 210v70M318 210v70" stroke={C.wood} strokeWidth="10" />
    <rect
      x="108"
      y="154"
      width="46"
      height="26"
      fill={C.wood}
      stroke={C.gold}
    />
    <circle cx="131" cy="167" r="3" fill={C.gold} />
    <path d="M168 180h58l-5 16h-48z" fill={C.steel} stroke={C.ink} />
    <Paper x={176} y={178} w={40} h={20} tilt={-6} />
    <circle cx="209" cy="193" r="6" fill="#23305c" />
    <path d="M280 196v-14M272 182h16" stroke={C.ink} strokeWidth="6" />
    <rect x="270" y="198" width="22" height="10" fill={C.ink} />
    <path
      d="M76 244h38l-5 20H81z"
      fill={C.steel}
      stroke={C.ink}
      strokeWidth="2"
    />
    <circle cx="95" cy="232" r="11" fill={C.parch} stroke={C.ink} />
    <path d="M95 232v-7m0 7h5" stroke={C.ink} />
    <path
      d="M128 262q4-28 26-20l6-12 4 14q8 10-6 20zM130 262q-16 2-12-18"
      fill={C.ink}
      stroke={C.ink}
      strokeWidth="3"
    />
    <ellipse cx="150" cy="206" rx="16" ry="4" fill="#23305c" />
    <rect
      x="316"
      y="214"
      width="52"
      height="56"
      fill={C.wood}
      stroke={C.ink}
      strokeWidth="3"
    />
    <path
      d="M342 224q-14 4-14 28h28q0-24-14-28zM342 252v6"
      fill={C.gold}
      stroke={C.ink}
      strokeWidth="2"
    />
  </>
);

const lighthouse = () => (
  <>
    <rect width="400" height="300" fill="#0d1624" />
    <path d="M0 180q100-14 200 0t200 0v40H0z" fill="#152438" />
    <path
      d="M200 110L400 40v70zM200 110L0 60v55z"
      fill="#f3dfae"
      opacity=".1"
    />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M${i * 100} 0V215`} stroke={C.steel} strokeWidth="5" />
    ))}
    <rect y="215" width="400" height="85" fill="#39322c" />
    <path d="M0 62h400M0 215h400" stroke={C.steel} strokeWidth="6" />
    <Lamp x={200} y={130} />
    <path
      d="M170 196h60l8 30h-76z"
      fill={C.steel}
      stroke={C.ink}
      strokeWidth="3"
    />
    <path
      d="M176 196v-60q24-30 48 0v60z"
      fill="#e9d79b"
      fillOpacity=".45"
      stroke={C.gold}
      strokeWidth="3"
    />
    <circle
      cx="200"
      cy="150"
      r="9"
      fill={C.ink}
      stroke={C.red}
      strokeWidth="3"
    />
    <rect
      x="30"
      y="66"
      width="50"
      height="46"
      fill={C.ink}
      stroke={C.gold}
      strokeWidth="3"
    />
    <path d="M38 80h32M38 90h24M38 100h28" stroke="#9fd0ae" />
    <Paper x={48} y={206} w={44} h={28} tilt={-8} />
    <ellipse cx="330" cy="90" rx="9" ry="15" fill="#8a7350" />
    <path
      d="M322 84q-30-18-26 12t26 8zM338 84q30-18 26 12t-26 8z"
      fill="#b29a6e"
      stroke={C.ink}
    />
    <circle cx="330" cy="86" r="3" fill={C.parch} />
    <path d="M110 86h44" stroke={C.paper} strokeWidth="4" opacity=".6" />
    <path d="M128 78l10 6-14 3z" fill="#e0832e" />
    <rect
      x="322"
      y="214"
      width="36"
      height="24"
      rx="5"
      fill={C.ink}
      stroke={C.parch}
    />
    <path d="M330 222h20M330 230h20" stroke={C.steel} />
    <Paper x={176} y={236} w={48} h={30} tilt={4} />
  </>
);

const cafe = () => (
  <>
    <Room wall="#5a4136" floor="#3e3027" line={206} />
    <path
      d="M22 30h120v90H22z"
      fill="#9db7bd"
      stroke={C.parch}
      strokeWidth="5"
    />
    <path d="M82 30v90" stroke={C.parch} strokeWidth="3" />
    <rect
      x="298"
      y="44"
      width="68"
      height="162"
      fill={C.wood}
      stroke={C.ink}
      strokeWidth="3"
    />
    <circle cx="308" cy="130" r="4" fill={C.gold} />
    <path d="M318 62q12-14 24 0v10h-24z" fill={C.gold} />
    <Paper x={38} y={78} w={34} h={26} tilt={-6} />
    <path d="M122 84l8-18 8 18v10h-16z" fill={C.ink} stroke={C.parch} />
    <Lamp x={200} y={140} />
    <path
      d="M130 168h140v10H130zM194 178v58M170 238h60"
      stroke={C.wood2}
      strokeWidth="8"
      fill={C.wood2}
    />
    <path
      d="M158 142h84l8 26H150z"
      fill={C.parch}
      stroke={C.ink}
      strokeWidth="2"
    />
    {[0, 1, 2, 3].map((i) => (
      <path
        key={i}
        d={`M${164 + i * 20} 144h10l1 11h-11zM${172 + i * 21} 156h11l1 11h-12z`}
        fill={C.forest}
      />
    ))}
    {[170, 188, 214, 232].map((x, i) => (
      <path
        key={x}
        d={`M${x - 4} ${150 + (i % 2) * 8}l4-14 4 14z`}
        fill={i % 2 ? C.ink : C.paper}
        stroke={C.ink}
      />
    ))}
    <rect
      x="56"
      y="208"
      width="30"
      height="22"
      rx="4"
      fill={C.ink}
      stroke={C.parch}
    />
    <circle cx="64" cy="218" r="4" fill={C.red} />
    <ellipse
      cx="340"
      cy="228"
      rx="30"
      ry="22"
      fill={C.steel}
      stroke={C.ink}
      strokeWidth="3"
    />
    <circle cx="356" cy="216" r="4" fill={C.paper} />
    <path
      d="M178 248h14v-10h-14zM208 252l16-5 3 9-16 5z"
      fill={C.paper}
      stroke={C.ink}
    />
  </>
);

const greenhouse = () => (
  <>
    <rect width="400" height="300" fill="#2c4436" />
    {Array.from({ length: 9 }, (_, i) => (
      <path
        key={i}
        d={`M${i * 50} 0V210M${i * 50} 0l25 30`}
        stroke={C.parch}
        opacity=".18"
        strokeWidth="2"
      />
    ))}
    <rect y="210" width="400" height="90" fill="#4a4338" />
    <Lamp x={200} y={140} />
    <path
      d="M168 176h64l-6 46h-52z"
      fill={C.paper}
      stroke={C.ink}
      strokeWidth="2"
    />
    <path d="M186 168h28l-4 16h-20z" fill="#a8643f" stroke={C.ink} />
    {[-28, -10, 10, 28].map((a) => (
      <path
        key={a}
        d={`M200 168q${a} -20 ${a * 1.3} -44`}
        stroke="#8fbc7a"
        strokeWidth="4"
        fill="none"
      />
    ))}
    <rect
      x="46"
      y="58"
      width="18"
      height="62"
      rx="9"
      fill={C.paper}
      stroke={C.ink}
    />
    <path d="M55 112V76" stroke={C.red} strokeWidth="4" />
    <rect
      x="44"
      y="208"
      width="54"
      height="26"
      fill={C.steel}
      stroke={C.ink}
      strokeWidth="3"
    />
    <path
      d="M52 214v14M62 214v14M72 214v14M82 214v14"
      stroke="#e0662e"
      strokeWidth="3"
    />
    <path
      d="M150 250q50-12 120-4"
      stroke={C.parch}
      strokeWidth="3"
      opacity=".5"
      fill="none"
    />
    <rect
      x="304"
      y="40"
      width="56"
      height="130"
      fill={C.steel}
      stroke={C.ink}
      strokeWidth="3"
    />
    <path d="M312 92h14" stroke={C.gold} strokeWidth="5" />
    <path
      d="M312 206h56v20h-56zM368 206l14-22"
      stroke={C.ink}
      strokeWidth="3"
      fill={C.wood2}
    />
    <circle cx="324" cy="236" r="9" fill={C.ink} stroke={C.gold} />
    <rect
      x="116"
      y="62"
      width="28"
      height="46"
      rx="5"
      fill={C.ink}
      stroke={C.parch}
    />
    <rect x="120" y="68" width="20" height="30" fill="#8aa79a" />
    {[40, 150, 260, 350].map((x) => (
      <ellipse
        key={x}
        cx={x}
        cy="170"
        rx="44"
        ry="12"
        fill={C.paper}
        opacity=".08"
      />
    ))}
  </>
);

const lift = () => (
  <>
    <rect width="400" height="300" fill="#4b4640" />
    <rect
      x="92"
      y="26"
      width="216"
      height="244"
      fill="#6d726f"
      stroke={C.gold}
      strokeWidth="6"
    />
    <path
      d="M92 230h216M130 26l0 204M270 26v204"
      stroke={C.ink}
      strokeWidth="2"
    />
    <rect x="152" y="34" width="96" height="26" fill={C.ink} />
    <text
      x="200"
      y="53"
      textAnchor="middle"
      fontFamily="monospace"
      fontSize="18"
      fill="#ff9d90"
    >
      12
    </text>
    <Lamp x={200} y={150} />
    <rect
      x="180"
      y="112"
      width="40"
      height="76"
      rx="4"
      fill={C.parch}
      stroke={C.ink}
      strokeWidth="2"
    />
    {[0, 1, 2, 3].map((i) => (
      <circle
        key={i}
        cx={192 + (i % 2) * 16}
        cy={128 + Math.floor(i / 2) * 20}
        r="5"
        fill={i === 1 ? '#e0a33c' : C.steel}
      />
    ))}
    <path
      d="M178 250q10-16 22 0t24-6"
      stroke={C.gold}
      strokeWidth="4"
      fill="none"
    />
    <rect
      x="30"
      y="66"
      width="48"
      height="52"
      fill={C.ink}
      stroke={C.steel}
      strokeWidth="3"
    />
    <path d="M38 80h32M38 92h22M38 104h28" stroke="#9fd0ae" />
    <rect
      x="42"
      y="206"
      width="56"
      height="32"
      fill={C.forest}
      stroke={C.ink}
      strokeWidth="2"
    />
    <rect
      x="58"
      y="212"
      width="24"
      height="18"
      fill="none"
      stroke={C.parch}
      strokeDasharray="3 3"
    />
    <path d="M308 70h46v42h-46z" fill={C.red} stroke={C.ink} strokeWidth="2" />
    <path d="M316 82h30M316 94h30" stroke={C.paper} />
    <rect
      x="326"
      y="206"
      width="28"
      height="40"
      rx="8"
      fill={C.ink}
      stroke={C.parch}
    />
    <circle cx="340" cy="218" r="6" fill="#5b87a6" />
    <path d="M114 62h34l-6 22h-22z" fill={C.ink} stroke={C.gold} />
  </>
);

const aquarium = () => (
  <>
    <rect width="400" height="300" fill="#0f2233" />
    <rect y="214" width="400" height="86" fill="#1b2c36" />
    {[96, 296].map((x, n) => (
      <g key={x}>
        <rect
          x={x - 60}
          y="52"
          width="136"
          height="100"
          fill="#1d5470"
          stroke={C.steel}
          strokeWidth="6"
        />
        <path d={`M${x - 56} 140q30-20 60 0t68 0v10h-128z`} fill="#b99a6a" />
        <rect
          x={x - 62}
          y="42"
          width="140"
          height="10"
          fill={n ? C.steel : C.gold}
        />
      </g>
    ))}
    <Lamp x={200} y={160} />
    <path
      d="M118 112q22-34 42 0-4 16-10 14 8 18-4 18-8-10-10-2t-12 0q-10 14-14-2-2-10 8-28z"
      fill="#b8664f"
      stroke={C.ink}
      strokeWidth="2"
    />
    <circle cx="132" cy="108" r="3" fill={C.paper} />
    {[316, 334, 348, 326].map((x, i) => (
      <path
        key={x}
        d={`M${x} ${76 + i * 14}q8-8 14 0l-5 3`}
        stroke="#f0a58c"
        strokeWidth="3"
        fill="none"
      />
    ))}
    <rect
      x="42"
      y="82"
      width="26"
      height="14"
      rx="3"
      fill={C.parch}
      stroke={C.ink}
    />
    <rect
      x="176"
      y="96"
      width="48"
      height="118"
      fill={C.wood}
      stroke={C.ink}
      strokeWidth="3"
    />
    <rect x="186" y="140" width="16" height="22" fill={C.ink} stroke={C.gold} />
    {Array.from({ length: 8 }, (_, i) => (
      <circle
        key={i}
        cx={104 + i * 28}
        cy={248 + (i % 2) * 8}
        r={5 - (i % 3)}
        fill="#8fc0d2"
        opacity=".6"
      />
    ))}
    <Paper x={50} y={204} w={40} h={34} tilt={-4} />
    <path d="M340 246v-18" stroke={C.steel} strokeWidth="4" />
    <rect
      x="328"
      y="206"
      width="24"
      height="24"
      rx="12"
      fill={C.ink}
      stroke={C.parch}
    />
  </>
);

const auction = () => (
  <>
    <Room wall="#3d2a30" floor="#54402c" line={196} />
    {[40, 140, 260, 360].map((x) => (
      <path
        key={x}
        d={`M${x} 0V196`}
        stroke={C.gold}
        opacity=".18"
        strokeWidth="8"
      />
    ))}
    <Lamp x={330} y={90} r={80} />
    <rect
      x="292"
      y="56"
      width="76"
      height="68"
      fill="#587589"
      stroke={C.gold}
      strokeWidth="6"
    />
    <path d="M295 106q20-12 36 0t34 0v15h-70z" fill="#27424f" />
    <path d="M320 100l8-24 10 24z" fill={C.paper} />
    <Lamp x={200} y={140} />
    <path
      d="M164 152h72v74h-72z"
      fill={C.wood}
      stroke={C.gold}
      strokeWidth="3"
    />
    <path d="M178 148h44" stroke={C.paper} strokeWidth="5" />
    <path d="M196 128l18 12M206 124l12 16" stroke={C.wood2} strokeWidth="6" />
    <rect
      x="32"
      y="74"
      width="46"
      height="30"
      rx="5"
      fill={C.ink}
      stroke={C.parch}
    />
    <path d="M40 74q14-16 30 0" stroke={C.parch} strokeWidth="4" fill="none" />
    <path d="M108 92h46l-6 12h-34z" fill={C.steel} />
    <Paper x={114} y={66} w={34} h={26} tilt={5} />
    {[40, 100].map((x) => (
      <path
        key={x}
        d={`M${x} 266v-34h30v34M${x} 248h30`}
        stroke={C.red}
        strokeWidth="5"
        fill="none"
      />
    ))}
    <Paper x={58} y={208} w={26} h={22} tilt={-14} />
    <rect
      x="322"
      y="214"
      width="38"
      height="26"
      rx="4"
      fill={C.ink}
      stroke={C.parch}
    />
    <circle cx="332" cy="227" r="5" fill={C.steel} />
    <circle cx="349" cy="227" r="5" fill={C.steel} />
    <rect
      x="176"
      y="236"
      width="48"
      height="22"
      fill={C.paper}
      stroke={C.ink}
    />
    <path d="M190 247q10-10 20 0" stroke={C.ink} fill="none" />
  </>
);

const terrace = () => (
  <>
    <rect width="400" height="300" fill="#27304a" />
    {[0, 134, 268].map((x, i) => (
      <g key={x}>
        <rect
          x={x + 4}
          y="42"
          width="126"
          height="170"
          fill={['#6b4a42', '#4c5a50', '#6a5a3e'][i]}
          stroke={C.ink}
          strokeWidth="3"
        />
        <path d={`M${x} 46l67-34 67 34z`} fill={C.night} />
      </g>
    ))}
    <rect y="212" width="400" height="88" fill="#4a4a4e" />
    <Lamp x={200} y={160} />
    <rect
      x="32"
      y="66"
      width="48"
      height="46"
      fill="#e2b862"
      stroke={C.ink}
      strokeWidth="3"
    />
    <rect x="40" y="86" width="32" height="20" fill={C.ink} />
    <rect
      x="108"
      y="58"
      width="44"
      height="44"
      fill="#8793a8"
      stroke={C.ink}
      strokeWidth="3"
    />
    <path d="M116 90h28M124 78l12 12" stroke={C.paper} strokeWidth="3" />
    <rect
      x="308"
      y="62"
      width="48"
      height="76"
      fill="#e2b862"
      stroke={C.ink}
      strokeWidth="3"
    />
    <path
      d="M314 96h36M318 96v12M346 96v12M312 108h40"
      stroke={C.red}
      strokeWidth="4"
    />
    <rect
      x="174"
      y="102"
      width="52"
      height="108"
      fill={C.forest}
      stroke={C.gold}
      strokeWidth="3"
    />
    <circle cx="216" cy="160" r="4" fill={C.gold} />
    <path d="M168 150h64" stroke="none" />
    <path d="M176 218h48M178 226h44" stroke={C.parch} opacity=".5" />
    <ellipse
      cx="200"
      cy="248"
      rx="34"
      ry="14"
      fill="#35618a"
      stroke={C.ink}
      strokeWidth="3"
    />
    <ellipse cx="200" cy="241" rx="24" ry="7" fill="#4a7da6" />
    <path
      d="M192 230q-6-10 2-18M208 230q6-10-2-18"
      stroke={C.paper}
      opacity=".6"
      fill="none"
      strokeWidth="2"
    />
    {[40, 54, 68, 82, 96].map((x) => (
      <path key={x} d={`M${x} 244v-48`} stroke={C.wood2} strokeWidth="7" />
    ))}
    <path
      d="M54 214h34M58 226h26"
      stroke={C.paper}
      strokeWidth="2"
      strokeDasharray="5 3"
    />
    <rect
      x="328"
      y="212"
      width="24"
      height="30"
      rx="6"
      fill={C.ink}
      stroke={C.parch}
    />
    <circle cx="340" cy="222" r="5" fill="#5b87a6" />
  </>
);

const SCENES: Record<string, () => JSX.Element> = {
  gallery,
  train,
  kitchen,
  station,
  clockshop,
  concert,
  postoffice,
  lighthouse,
  cafe,
  greenhouse,
  lift,
  aquarium,
  auction,
  terrace,
};

const W = 400;
const H = 300;

/** A square window of the scene centred on (x, y), kept inside the art. */
const focusBox = ({ x, y, zoom }: { x: number; y: number; zoom: number }) => {
  const size = H / zoom;
  const clamp = (v: number, max: number) => Math.min(Math.max(v, 0), max);
  const left = clamp(x - size / 2, W - size);
  const top = clamp(y - size / 2, H - size);
  return `${left} ${top} ${size} ${size}`;
};

export const Scene = ({
  art,
  title,
  focus,
}: {
  art: string;
  title?: string;
  focus?: { x: number; y: number; zoom: number };
}) => {
  const Draw = SCENES[art] ?? gallery;
  return (
    <svg
      className="scene-art"
      viewBox={focus ? focusBox(focus) : `0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      {...(title
        ? { role: 'img', 'aria-label': title }
        : { 'aria-hidden': true })}
    >
      <defs>
        <radialGradient id="lamp">
          <stop offset="0" stopColor="#f3dfae" stopOpacity=".28" />
          <stop offset="1" stopColor="#f3dfae" stopOpacity="0" />
        </radialGradient>
      </defs>
      <Draw />
    </svg>
  );
};
