import { useId } from "react";

const F = "Barlow Condensed, sans-serif";

// cover colours per issue
const TONES = {
    navy: { bg: "#232d4b", spine: "#151c30", band: "#ff5f00", kick: "#ff5f00", out: "#ff5f00", seam: "#ff5f00" },
    ink: { bg: "#151c30", spine: "#0b1020", band: "#ff5f00", kick: "#ff5f00", out: "#ff5f00", seam: "#ff5f00" },
    orange: { bg: "#ff5f00", spine: "#c94a00", band: "#232d4b", kick: "#232d4b", out: "#ffffff", seam: "#232d4b" },
};

/** Illustrated hardback issue cover. Title is split by a crack; colour and numbers follow the issue. */
export function BookCover({ className = "", volNo = 2, issueNo = 1, year = "", tone = "navy", coverImage = null }) {
    const uid = useId().replace(/:/g, "");
    const t = TONES[tone] || TONES.navy;
    const label = `VOL. ${volNo} · ISSUE ${issueNo}${year ? ` · ${year}` : ""}`;

    if (coverImage) {
        return <img src={coverImage} alt={`Transformations Journal ${label}`} className={`rounded-sm shadow-2xl ${className}`} />;
    }

    const Title = ({ right }) => (
        <g fontFamily={F}>
            <text x="56" y="50" fontSize="8.5" fontWeight="700" letterSpacing="3" fill={t.kick}>DEMOCRATIC FUTURES PROJECT</text>
            <text x="54" y="132" fontSize="27" fontWeight="900" fill={right ? "#232d4b" : "#fff"}>TRANSFORMATION</text>
            <text x="54" y="164" fontSize="27" fontWeight="900" fill={right ? "#232d4b" : "#fff"}>JOURNAL</text>
            <text x="54" y="262" fontSize="9" fontWeight="700" letterSpacing="2.2" fill={right ? "#232d4b" : "#fff"}>{label}</text>
            <text x="54" y="306" fontSize="52" fontWeight="900" fill="none" stroke={right ? "#232d4b" : t.out} strokeWidth="1.4">{volNo}.{issueNo}</text>
        </g>
    );

    return (
        <div className={`[perspective:1100px] ${className}`}>
            <svg
                viewBox="0 0 260 340"
                role="img"
                aria-label={`Transformations Journal, ${label}, book cover`}
                className="block w-full drop-shadow-[0_18px_22px_rgba(21,28,48,.35)] transition-transform duration-500 [transform:rotateY(-14deg)] hover:[transform:rotateY(-3deg)] motion-reduce:transition-none"
            >
                <defs>
                    <clipPath id={`r${uid}`}><polygon points="196,4 246,4 246,320 156,320" /></clipPath>
                    <clipPath id={`l${uid}`}><polygon points="10,4 196,4 156,320 10,320" /></clipPath>
                </defs>
                <ellipse cx="132" cy="332" rx="100" ry="6" fill="rgba(0,0,0,.18)" />
                <rect x="20" y="12" width="232" height="312" rx="2" fill="#f4f4f0" stroke="rgba(35,45,75,.3)" />
                <rect x="10" y="4" width="236" height="316" rx="3" fill={t.bg} />
                <g clipPath={`url(#r${uid})`}>
                    <g transform="translate(0 3)">
                        <rect x="150" y="0" width="100" height="330" fill="#f4f4f0" />
                        <Title right />
                    </g>
                </g>
                <g clipPath={`url(#l${uid})`}><Title /></g>
                <polygon points="195,4 198.5,4 158.5,320 155,320" fill={t.seam} />
                <rect x="10" y="4" width="26" height="316" rx="3" fill={t.spine} />
                <rect x="10" y="40" width="26" height="3" fill={t.band} />
                <rect x="10" y="276" width="26" height="3" fill={t.band} />
                <rect x="35" y="4" width="2" height="316" fill="rgba(255,255,255,.12)" />
                <polygon points="214,4 232,4 232,46 223,38 214,46" fill={t.band} />
            </svg>
        </div>
    );
}

/** Stack of books, decorative. Works on light or navy backgrounds. */
export function BookStack({ className = "" }) {
    return (
        <svg viewBox="0 0 330 230" aria-hidden="true" className={className}>
            <ellipse cx="160" cy="218" rx="140" ry="7" fill="rgba(0,0,0,.2)" />
            <g transform="rotate(11 292 200)">
                <rect x="268" y="36" width="36" height="164" rx="2" fill="#f4f4f0" stroke="#232d4b" strokeWidth="1.5" />
                <rect x="268" y="60" width="36" height="5" fill="#ff5f00" />
                <rect x="268" y="170" width="36" height="5" fill="#ff5f00" />
            </g>
            <rect x="22" y="150" width="250" height="52" rx="3" fill="#151c30" stroke="rgba(255,255,255,.3)" />
            <rect x="22" y="160" width="250" height="3" fill="#ff5f00" />
            <rect x="22" y="189" width="250" height="3" fill="#ff5f00" />
            <text x="150" y="181" textAnchor="middle" fontFamily={F} fontWeight="900" fontSize="17" letterSpacing="4" fill="#fff">TRANSFORMATIONS</text>
            <rect x="44" y="104" width="214" height="46" rx="3" fill="#ff5f00" />
            <rect x="44" y="113" width="214" height="2.5" fill="#fff" opacity=".7" />
            <rect x="44" y="138" width="214" height="2.5" fill="#fff" opacity=".7" />
            <text x="151" y="131" textAnchor="middle" fontFamily={F} fontWeight="900" fontSize="15" letterSpacing="4" fill="#fff">DEMOCRACY</text>
            <g transform="rotate(-3 150 70)">
                <rect x="34" y="62" width="226" height="42" rx="3" fill="#f4f4f0" stroke="#232d4b" strokeWidth="1.5" />
                <rect x="34" y="70" width="226" height="2.5" fill="#232d4b" />
                <rect x="34" y="94" width="226" height="2.5" fill="#232d4b" />
                <text x="147" y="89" textAnchor="middle" fontFamily={F} fontWeight="900" fontSize="14" letterSpacing="4" fill="#232d4b">PEACE</text>
            </g>
        </svg>
    );
}