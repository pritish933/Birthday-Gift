// Bubu - pink bear
export const Bubu = ({ size = 100 }) => (
  <svg width={size} height={size * 1.1} viewBox="0 0 100 110">
    <ellipse cx="50" cy="83" rx="36" ry="27" fill="#FFB7C5"/>
    <ellipse cx="20" cy="76" rx="13" ry="9" fill="#FFB7C5" transform="rotate(-30 20 76)"/>
    <ellipse cx="80" cy="76" rx="13" ry="9" fill="#FFB7C5" transform="rotate(30 80 76)"/>
    <circle cx="50" cy="40" r="32" fill="#FFD1DC"/>
    <circle cx="24" cy="14" r="12" fill="#FF8FAB"/>
    <circle cx="76" cy="14" r="12" fill="#FF8FAB"/>
    <circle cx="24" cy="14" r="7" fill="#FFB7C5"/>
    <circle cx="76" cy="14" r="7" fill="#FFB7C5"/>
    <circle cx="38" cy="37" r="8" fill="#2d2d2d"/>
    <circle cx="62" cy="37" r="8" fill="#2d2d2d"/>
    <circle cx="40" cy="34" r="3" fill="white"/>
    <circle cx="64" cy="34" r="3" fill="white"/>
    <ellipse cx="50" cy="47" rx="6" ry="4" fill="#FF6B88"/>
    <path d="M44 53 Q50 59 56 53" stroke="#FF6B88" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <ellipse cx="30" cy="47" rx="7" ry="4" fill="#FFB7C5" opacity="0.7"/>
    <ellipse cx="70" cy="47" rx="7" ry="4" fill="#FFB7C5" opacity="0.7"/>
    <ellipse cx="50" cy="83" rx="22" ry="17" fill="#FFE4EC"/>
  </svg>
);

// Dudu - yellow bear
export const Dudu = ({ size = 80 }) => (
  <svg width={size} height={size * 1.1} viewBox="0 0 100 110">
    <ellipse cx="50" cy="83" rx="30" ry="24" fill="#FFE08A"/>
    <ellipse cx="22" cy="77" rx="12" ry="8" fill="#FFE08A" transform="rotate(-25 22 77)"/>
    <ellipse cx="78" cy="77" rx="12" ry="8" fill="#FFE08A" transform="rotate(25 78 77)"/>
    <circle cx="50" cy="42" r="28" fill="#FFDA6B"/>
    <circle cx="26" cy="18" r="10" fill="#FFB347"/>
    <circle cx="74" cy="18" r="10" fill="#FFB347"/>
    <circle cx="26" cy="18" r="6" fill="#FFE08A"/>
    <circle cx="74" cy="18" r="6" fill="#FFE08A"/>
    <circle cx="39" cy="39" r="7" fill="#2d2d2d"/>
    <circle cx="61" cy="39" r="7" fill="#2d2d2d"/>
    <circle cx="41" cy="36" r="2.5" fill="white"/>
    <circle cx="63" cy="36" r="2.5" fill="white"/>
    <ellipse cx="50" cy="49" rx="6" ry="4" fill="#FFA07A"/>
    <path d="M45 54 Q50 59 55 54" stroke="#FFA07A" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
    <ellipse cx="30" cy="47" rx="6" ry="3.5" fill="#FFB347" opacity="0.6"/>
    <ellipse cx="70" cy="47" rx="6" ry="3.5" fill="#FFB347" opacity="0.6"/>
    <ellipse cx="50" cy="83" rx="18" ry="14" fill="#FFF3C4"/>
  </svg>
);
