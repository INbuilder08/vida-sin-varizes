interface TeacupProgressProps {
  /** Progress from 0 to 1 */
  progress: number;
  label?: string;
  size?: 'compact' | 'large';
}

export function TeacupProgress({
  progress,
  label,
  size = 'compact',
}: TeacupProgressProps) {
  const clamped = Math.max(0, Math.min(1, progress));
  const percent = Math.round(clamped * 100);

  // Cup interior vertical bounds in SVG viewBox (y=24 top rim, y=72 base)
  const liquidTopY = 25 + (1 - clamped) * 46;
  const liquidHeight = 72 - liquidTopY + 4;

  if (size === 'large') {
    return (
      <div
        className="flex flex-col items-center gap-4"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? 'Progress'}
      >
        <svg
          viewBox="0 0 110 92"
          className="h-28 w-32 overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="large-cup-interior">
              <path d="M18 24 H80 V45 C80 63 66 74 49 74 C32 74 18 63 18 45 Z" />
            </clipPath>
          </defs>

          {/* Gentle steam wisps */}
          <path
            d="M36 17 C33 12 39 9 36 4"
            fill="none"
            stroke="#1F5A45"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="animate-steam-1"
          />
          <path
            d="M49 15 C46 10 52 7 49 2"
            fill="none"
            stroke="#B0462B"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="animate-steam-2"
          />
          <path
            d="M62 17 C59 12 65 9 62 4"
            fill="none"
            stroke="#1F5A45"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="animate-steam-3"
          />

          {/* Saucer */}
          <ellipse cx="49" cy="81" rx="38" ry="6" fill="#CFE6E8" />
          <path
            d="M15 79 Q49 87 83 79"
            fill="none"
            stroke="#14261F"
            strokeWidth="2"
            strokeOpacity="0.22"
            strokeLinecap="round"
          />

          {/* Handle */}
          <path
            d="M80 31 H87 C96 31 99 39 99 45 C99 54 93 60 83 60 H77"
            fill="none"
            stroke="#14261F"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Cup background */}
          <path
            d="M18 24 H80 V45 C80 63 66 74 49 74 C32 74 18 63 18 45 Z"
            fill="#FFFFFF"
          />

          {/* Rooibos tea fill */}
          <g clipPath="url(#large-cup-interior)">
            <rect
              x="14"
              y={liquidTopY}
              width="70"
              height={liquidHeight}
              fill="#B0462B"
              style={{
                transition: 'y 420ms cubic-bezier(0.16, 1, 0.3, 1), height 420ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
            {/* Warm surface highlight */}
            {clamped > 0.04 && (
              <ellipse
                cx="49"
                cy={liquidTopY + 1}
                rx="32"
                ry="3.2"
                fill="#C85D41"
                style={{
                  transition: 'cy 420ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
            )}
          </g>

          {/* Cup outline */}
          <path
            d="M18 24 H80 V45 C80 63 66 74 49 74 C32 74 18 63 18 45 Z"
            fill="none"
            stroke="#14261F"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Subtle glass reflection */}
          <path
            d="M27 32 V45 C27 54 31 61 36 65"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />
        </svg>

        <span className="text-sm font-medium text-ink-muted tabular-nums">
          {percent}%
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 w-full">
      <div
        className="flex items-center gap-3 flex-1 min-w-0"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? 'Quiz progress'}
      >
        <div className="relative h-2.5 flex-1 rounded-full bg-water/80 overflow-hidden">
          <div
            className="h-full rounded-full bg-rooibos origin-left"
            style={{
              transform: `scaleX(${clamped})`,
              transition: 'transform 360ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        </div>

        {/* Inline teacup icon that fills with rooibos colour */}
        <svg
          viewBox="0 0 110 90"
          className="h-10 w-12 shrink-0"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="compact-cup-interior">
              <path d="M18 24 H80 V45 C80 63 66 74 49 74 C32 74 18 63 18 45 Z" />
            </clipPath>
          </defs>

          {/* Steam wisps appear once tea starts filling */}
          {clamped > 0.15 && (
            <>
              <path
                d="M38 17 C35 12 41 9 38 4"
                fill="none"
                stroke="#1F5A45"
                strokeWidth="3"
                strokeLinecap="round"
                className="animate-steam-1"
              />
              <path
                d="M54 15 C51 10 57 7 54 2"
                fill="none"
                stroke="#B0462B"
                strokeWidth="3"
                strokeLinecap="round"
                className="animate-steam-2"
              />
            </>
          )}

          {/* Saucer */}
          <ellipse cx="49" cy="80" rx="34" ry="5" fill="#CFE6E8" />

          {/* Handle */}
          <path
            d="M80 31 H87 C95 31 98 38 98 44 C98 53 92 59 83 59 H77"
            fill="none"
            stroke="#14261F"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Cup interior base */}
          <path
            d="M18 24 H80 V45 C80 63 66 74 49 74 C32 74 18 63 18 45 Z"
            fill="#FFFFFF"
          />

          {/* Rooibos fill */}
          <g clipPath="url(#compact-cup-interior)">
            <rect
              x="14"
              y={liquidTopY}
              width="70"
              height={liquidHeight}
              fill="#B0462B"
              style={{
                transition: 'y 360ms cubic-bezier(0.16, 1, 0.3, 1), height 360ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
            {clamped > 0.05 && (
              <ellipse
                cx="49"
                cy={liquidTopY + 1}
                rx="32"
                ry="3"
                fill="#C85D41"
                style={{
                  transition: 'cy 360ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
            )}
          </g>

          {/* Cup outline */}
          <path
            d="M18 24 H80 V45 C80 63 66 74 49 74 C32 74 18 63 18 45 Z"
            fill="none"
            stroke="#14261F"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {label && (
        <span className="text-[15px] font-medium text-ink-muted tabular-nums whitespace-nowrap shrink-0">
          {label}
        </span>
      )}
    </div>
  );
}
