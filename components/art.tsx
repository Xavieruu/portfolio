// Two bands of cubic curves weave through the center of the monogram.
export default function Art() {
  return (
    <svg className="art" viewBox="0 0 420 360" fill="none" aria-hidden="true">
      {[0, 1].map((n) => (
        <g key={n} transform={n ? "translate(420 0) scale(-1 1)" : ""}>
          {Array.from({ length: 27 }, (_, i) => {
            const t = i / 26;
            return (
              <path
                key={i}
                stroke="currentColor"
                strokeWidth="1.65"
                d={`M${21 + 80 * t} ${107 - 70 * t} C${156 + 65 * t} ${-35 + 25 * t} ${199 + 65 * t} ${370 + 25 * t} ${319 + 80 * t} ${323 - 70 * t}`}
              />
            );
          })}
        </g>
      ))}
    </svg>
  );
}
