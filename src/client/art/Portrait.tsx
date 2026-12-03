import type { PortraitSpec } from '../../shared/api';

const INK = '#101313';

const Hair = ({
  style,
  fill,
}: {
  style: PortraitSpec['hairStyle'];
  fill: string;
}) => {
  const paths: Record<PortraitSpec['hairStyle'], string> = {
    crop: 'M30 45q-2-30 30-30t30 30q-8-16-30-15t-30 15z',
    bob: 'M26 76q-6-62 34-62t34 62l-12-2q4-30-5-36-20 12-38 4-5 12-1 32z',
    bun: 'M30 48q0-30 30-30t30 30q-12-18-30-17t-30 17zM48 20q-2-18 12-18t12 18q-12-6-24 0z',
    curls:
      'M28 52q-12-8-2-18-4-16 14-16 8-14 22-6 18-6 22 10 16 6 8 18 6 10-4 14 0-22-12-24-18 8-32 0-14 2-16 22z',
    bald: 'M29 52q-5-6 1-16 0 8 3 12zM91 52q5-6-1-16 0 8-3 12z',
    long: 'M24 96q-10-82 36-82t36 82l-14-4q8-38-8-52-14 14-34 10-4 20 0 42z',
    cap: 'M28 40q2-28 32-28t32 28l12 6H28z',
  };
  return <path d={paths[style]} fill={fill} stroke={INK} strokeWidth="1.500" />;
};

export const Portrait = ({
  spec,
  name,
}: {
  spec: PortraitSpec;
  name: string;
}) => (
  <svg
    className="portrait"
    viewBox="0 0 120 130"
    role="img"
    aria-label={`Portrait of ${name}`}
  >
    <rect width="120" height="130" fill="#d8c8a6" />
    <path
      d="M0 0h120v130H0z"
      fill="none"
      stroke={INK}
      strokeOpacity=".2"
      strokeWidth="10"
    />
    {spec.creature === 'dog' ? (
      <g stroke={INK} strokeWidth="2">
        <path d="M18 130q6-40 42-40t42 40z" fill={spec.skin} />
        <path d="M42 97q18 12 36 0v9q-18 11-36 0z" fill={spec.coat} />
        <ellipse cx="60" cy="60" rx="30" ry="34" fill={spec.skin} />
        <path
          d="M34 40q-24 4-18 40 16 4 24-22zM86 40q24 4 18 40-16 4-24-22z"
          fill={spec.hair}
        />
        <ellipse cx="60" cy="76" rx="18" ry="14" fill="#f0dcbc" />
        <ellipse cx="60" cy="69" rx="7" ry="5" fill={INK} />
        <path d="M60 74v8q-6 5-11 0m11 0q6 5 11 0" fill="none" />
        <circle cx="48" cy="54" r="4" fill={INK} />
        <circle cx="72" cy="54" r="4" fill={INK} />
        <circle cx="43" cy="82" r="4" fill="#e2c44f" stroke="none" />
      </g>
    ) : spec.creature === 'machine' ? (
      <g stroke={INK} strokeWidth="2">
        <rect x="22" y="22" width="76" height="86" rx="18" fill={spec.coat} />
        <circle cx="60" cy="58" r="24" fill={spec.skin} />
        <circle cx="60" cy="58" r="11" fill={spec.hair} />
        <circle cx="64" cy="54" r="3" fill="#fff" stroke="none" />
        {[40, 50, 60, 70, 80].map((x, i) => (
          <path
            key={x}
            d={`M${x} ${96 - (i % 2) * 5}v${(i % 2) * 10 + 2}`}
            stroke={spec.hair}
            strokeWidth="3"
          />
        ))}
        <path d="M60 22V10" />
        <circle cx="60" cy="8" r="4" fill="#A94E46" />
      </g>
    ) : (
      <g>
        {spec.hairStyle === 'long' || spec.hairStyle === 'bob' ? (
          <path d="M28 40h64l6 52H22z" fill={spec.hair} />
        ) : null}
        <path
          d="M14 130q4-34 34-38h24q30 4 34 38z"
          fill={spec.coat}
          stroke={INK}
          strokeWidth="2"
        />
        <path d="M50 78h20v18q-10 10-20 0z" fill={spec.skin} />
        <path
          d="M48 92l12 20 12-20"
          fill="none"
          stroke="#F5EFE3"
          strokeWidth="3"
        />
        <ellipse
          cx="60"
          cy="54"
          rx="29"
          ry="34"
          fill={spec.skin}
          stroke={INK}
          strokeWidth="1.500"
        />
        <path
          d="M60 22q34 4 28 40-4 22-22 26 14-28-6-66z"
          fill={INK}
          opacity=".12"
        />
        <Hair
          style={spec.hairStyle}
          fill={spec.hairStyle === 'cap' ? spec.coat : spec.hair}
        />
        <path
          d="M43 48q6-4 12-1M65 47q6-3 12 1"
          stroke={INK}
          strokeWidth="2.200"
          fill="none"
        />
        <circle cx="49" cy="55" r="2.600" fill={INK} />
        <circle cx="71" cy="55" r="2.600" fill={INK} />
        <path
          d="M60 56l-3 13h6"
          stroke={INK}
          strokeOpacity=".5"
          strokeWidth="1.500"
          fill="none"
        />
        <path d="M51 77q9 4 18-1" stroke={INK} strokeWidth="2" fill="none" />
        {spec.accessory === 'glasses' && (
          <path
            d="M39 55a10 8 0 1020 0 10 8 0 10-20 0M61 55a10 8 0 1020 0 10 8 0 10-20 0M59 53h2"
            stroke={INK}
            strokeWidth="2"
            fill="none"
          />
        )}
        {spec.accessory === 'monocle' && (
          <path
            d="M61 55a10 10 0 1020 0 10 10 0 10-20 0M81 58q8 16 0 34"
            stroke="#8d7547"
            strokeWidth="2"
            fill="none"
          />
        )}
        {spec.accessory === 'moustache' && (
          <path
            d="M47 75q6-9 13-3 7-6 13 3-7-1-13-1t-13 1z"
            fill={spec.hair}
            stroke={INK}
          />
        )}
        {spec.accessory === 'earrings' && (
          <g fill="#C7A66A">
            <circle cx="31" cy="68" r="3.500" />
            <circle cx="89" cy="68" r="3.500" />
          </g>
        )}
        {spec.accessory === 'headset' && (
          <path
            d="M30 56q-2-44 30-44t30 44M90 56v10q-2 10-18 11"
            stroke={INK}
            strokeWidth="4"
            fill="none"
          />
        )}
        {spec.accessory === 'scarf' && (
          <path
            d="M40 88q20 14 40 0l4 12q-22 12-48 0zM70 100l8 30H66z"
            fill="#C7A66A"
            stroke={INK}
          />
        )}
      </g>
    )}
  </svg>
);
