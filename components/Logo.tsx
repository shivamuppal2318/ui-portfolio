type LogoProps = {
  width?: number;
  height?: number;
  className?: string;
  idSuffix?: string;
  variant?: "default" | "hero" | "subtle";
};

const RIGHT_LOOP =
  "M38.6224 0.00585917L38.6257 2.55041C43.6149 -1.35307 50.709 -0.689019 54.9099 3.9585C59.1275 8.62351 59.0101 15.7706 54.666 20.3089C50.3178 24.8506 43.1196 25.2847 38.2653 21.1513C37.4729 20.4764 36.7979 19.7582 36.0746 18.9684C34.0053 16.7096 32.1525 14.3667 30.2165 11.9763C27.3249 8.40605 24.3908 4.65504 20.9241 1.68056C20.0101 0.98402 19.137 0.410788 18 0.0100251L25.7767 0.00169323L40.9097 17.3603C43.887 20.0948 48.3917 20.029 51.1968 17.2453C54.0026 14.4508 54.1192 9.93744 51.4473 7.01212C48.7755 4.08681 44.205 3.79936 41.1561 6.43973C39.3133 8.06111 38.4684 10.374 38.6341 12.9169L34.0253 7.72533L34.0212 0.00419279H38.6232L38.6224 0.00585917Z";

const LEFT_LOOP =
  "M32.2381 24.0009L17.1282 6.67398C14.5373 4.26249 10.6843 3.93346 7.77699 5.94262C4.97879 7.91013 3.8049 11.5836 5.20774 14.8889C6.51734 17.9742 9.84421 19.8834 13.3218 19.2529C16.5654 18.6648 19.1946 15.9034 19.3453 12.4266L19.4019 11.1196L23.9784 16.275L23.9826 23.9859L19.3786 23.9884L19.3661 21.4628C14.3242 25.362 7.22668 24.6723 3.03895 19.9817C-1.13962 15.3012 -0.994752 8.14587 3.38529 3.64025C7.76534 -0.865356 14.9477 -1.27269 19.7915 2.89557L20.5275 3.56779C22.32 5.38286 23.9318 7.26873 25.5436 9.2529L29.6148 14.2675L33.4179 18.7323C34.3495 19.826 35.371 20.7722 36.4259 21.7377C37.4857 22.7089 38.6096 23.4728 40 23.9776L32.2381 24.0001V24.0009Z";

export function Logo({
  width = 48,
  height,
  className = "",
  idSuffix = "",
  variant = "default",
}: LogoProps) {
  const aspect = 60 / 25;
  const w = width;
  const h = height ?? Math.round(width / aspect);
  const gradId = `logo-grad${idSuffix}`;
  const glossId = `logo-gloss${idSuffix}`;
  const isHero = variant === "hero";

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: w, height: h }}
    >
      {isHero && (
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{ width: w * 2, height: h * 2 }}
        >
          <div
            className="absolute inset-0 rounded-full blur-[100px]"
            style={{
              background:
                "radial-gradient(circle, rgba(238,43,58,0.5) 0%, rgba(238,43,58,0.1) 50%, transparent 72%)",
            }}
          />
        </div>
      )}

      <svg
        viewBox="0 0 60 25"
        width={w}
        height={h}
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10"
        role="img"
        aria-label="ANIT AGENCY logo"
        shapeRendering="geometricPrecision"
        style={{
          filter: isHero
            ? "drop-shadow(0 0 42px rgba(238,43,58,0.56)) drop-shadow(0 0 12px rgba(238,43,58,0.42))"
            : variant === "subtle"
              ? "drop-shadow(0 0 8px rgba(238,43,58,0.14))"
              : undefined,
        }}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF3A32" />
            <stop offset="45%" stopColor="#EE0000" />
            <stop offset="100%" stopColor="#B60000" />
          </linearGradient>
          <linearGradient id={glossId} x1="0%" y1="0%" x2="44%" y2="88%">
            <stop offset="0%" stopColor="#FFF1E7" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path d={RIGHT_LOOP} fill={`url(#${gradId})`} />
        <path d={LEFT_LOOP} fill={`url(#${gradId})`} />
        {isHero && (
          <path
            d="M4 15C4.8 7.5 11.5 2.8 19.7 4.8C24.5 6 28.5 9.4 32.4 13.8"
            fill="none"
            stroke={`url(#${glossId})`}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        )}
      </svg>
    </div>
  );
}
