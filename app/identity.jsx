import { Zap, Orbit, Shield, Flame, Trophy } from "lucide-react";
export function Logo() {
  return (
    <a href="#home" className="brand" aria-label="KPPARENA">
      <svg width="43" height="40" viewBox="0 0 46 40" aria-hidden>
        <path fill="#144fed" d="M10 3h11L11 37H0zm12 15L36 3h10L26 24l-8-1z" />
        <path fill="#f02a40" d="M18 24l9-9 12 22H26z" />
      </svg>
      <span>
        KPP<b>ARENA</b>
      </span>
    </a>
  );
}
export function Crest({ i }) {
  const Mark = [Zap, Orbit, Shield, Flame, Trophy][i % 5];
  const color = [
    "#5737bf",
    "#006ddd",
    "#d72031",
    "#ed6715",
    "#3145af",
    "#218173",
  ][i % 6];
  return (
    <span className="crest" style={{ color }}>
      {i > 2 ? (
        <Mark size={35} strokeWidth={3} />
      ) : (
        <svg viewBox="0 0 64 64" width="100%" aria-hidden>
          {i === 0 ? (
            <>
              <path
                fill="#151b38"
                d="M3 3l19 10 10-5 10 5L61 3l-5 23 5 13-12-2 3 9-20 15-20-15 3-9-12 2 5-13z"
              />
              <path
                fill="#9375ff"
                d="M10 12l16 9 6-8 6 8 16-9-7 14 8 8-14-3-5 11 11-4-15 17-15-17 11 4-5-11-14 3 8-8z"
              />
              <path
                fill="white"
                d="M16 24l13 5v5zm32 0L35 34v-5zM27 43h10l-5 5z"
              />
            </>
          ) : i === 1 ? (
            <>
              <path
                fill="#082f78"
                d="M1 10l25 12-6-13 19 3 6 9-11-2 3 8L63 9 53 33 38 47l-6 14-8-16L9 33z"
              />
              <path
                fill="#20adff"
                d="M0 4l26 18 6 19L3 19l22 10-20-6 18 17-14-6 23 25 21-26-13 7 21-23-24 14 26-27-7 17-24 25L5 20z"
              />
              <path fill="white" d="M29 16l9 1-5 2zM18 32l14 10 14-10-14 18z" />
            </>
          ) : (
            <>
              <path
                fill="#241628"
                d="M3 7l17 6 12-8 12 8 17-6-7 20 6 12-28 22L4 39l6-12z"
              />
              <path
                fill="#ed2337"
                d="M8 13l12 7 12-10 12 10 12-7-9 17 7 6-13 9-9-10-9 10-13-9 7-6z"
              />
              <path
                fill="#fff"
                d="M14 24l15 5-3 4zm36 0L38 33l-3-4zM21 39l6 3 1 9zm22 0-7 12 1-9z"
              />
            </>
          )}
        </svg>
      )}
    </span>
  );
}
