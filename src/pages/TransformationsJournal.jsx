import { useContext, useMemo, useState } from "react";
import { currentIssues } from "../data/currentIssues";
import { RouterContext } from "../context/router";
import { BookCover, BookStack } from "../pages/Books";
import { useSaved } from "../hooks/useSaved";
import { inline } from "../utils/inline";
import { motion } from "motion/react";
import jornalimg from "../assets/journal.jpg";
import {
    excerpt, filterTypes, haystack, issuePath, pieceType, readingMinutes, specialIds,
} from "../utils/issues";

const cond = "font-[family-name:Barlow_Condensed,sans-serif]";
const wrap = "mx-auto w-full max-w-[1120px] px-6";

/* ------------------------------------------------------------------ */
/*  ISSUE ARCHIVE — add future volumes here                            */
/* ------------------------------------------------------------------ */
const ISSUES = [
   
    {
        id: "vol-1-issue-2",
        volume: "Vol 1",
        issue: "Issue 2",
        published: false,
        pieces: 0,
        guestEditor: "—",
        publisher: "Democratic Futures Project",
        blurb: "Second issue. Coming soon.",
    },
    {
        id: "vol-2-issue-1",
        volume: "Vol 2",
        issue: "Issue 1",
        published: true,
        pieces: currentIssues.filter((i) => !i.empty).length,
        guestEditor: "Katelyn Bremer",
        publisher: "Democratic Futures Project",
        blurb: "The current issue — martial law, economic sovereignty, authoritarianism, digital rights, and education.",
    },
     {
        id: "vol-1-issue-1",
        volume: "Vol 1",
        issue: "Issue 1",
        published: false,
        pieces: 0,
        guestEditor: "—",
        publisher: "Democratic Futures Project",
        blurb: "The inaugural issue. Coming soon.",
    },
];

function Entry({ issue, dark, saved, onToggle, onOpen }) {
    const n = issue.id === "introduction" ? "0" : issue.label;
    const mins = readingMinutes(issue);
    const text = excerpt(issue);
    const line = dark ? "border-white/20" : "border-[rgba(35,45,75,.2)]";

    return (
        <li
            className={`group relative border-t last:border-b ${line} ${
                issue.empty ? "border-dashed" : ""
            } after:absolute after:-bottom-px after:left-0 after:h-[3px] after:w-0 after:bg-(--orange) after:transition-[width] after:duration-300 after:content-[''] hover:after:w-full focus-within:after:w-full motion-reduce:after:transition-none`}
        >
            <article className="grid grid-cols-[clamp(52px,9vw,96px)_minmax(0,1fr)] gap-x-5 py-7">
                <span
                    aria-hidden="true"
                    className={`${cond} select-none text-[clamp(56px,9vw,100px)] font-black leading-[.85] text-transparent transition-[color,-webkit-text-stroke-color] duration-200 motion-reduce:transition-none group-hover:text-(--orange) group-hover:[-webkit-text-stroke-color:var(--orange)] ${
                        dark ? "[-webkit-text-stroke:2px_#fff]" : "[-webkit-text-stroke:2px_var(--navy)]"
                    } ${issue.empty ? "opacity-30" : ""}`}
                >
                    {n}
                </span>

                <div className="min-w-0">
                    <p className={`${cond} mb-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-bold uppercase leading-none tracking-[2px]`}>
                        <span className={`px-2 py-1 text-white ${dark ? "bg-(--orange)" : "bg-(--navy)"}`}>
                            {pieceType[issue.id]}
                        </span>
                        {!issue.empty && issue.tag !== pieceType[issue.id] && (
                            <span className="text-(--orange)">{issue.tag}</span>
                        )}
                        {mins > 0 && <span className={dark ? "text-white/60" : "text-(--fog)"}>{mins} min read</span>}
                    </p>

                    <h3 className="m-0 text-[clamp(21px,2.5vw,29px)] font-normal leading-[1.25]">
                        <a
                            href={issuePath(issue.id)}
                            onClick={(e) => onOpen(e, issue.id)}
                            className={`no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--orange) ${
                                issue.empty ? "text-(--fog)" : dark ? "text-white hover:text-(--orange)" : "text-(--navy) hover:text-(--orange)"
                            }`}
                        >
                            {issue.title}
                        </a>
                    </h3>

                    {issue.author && (
                        <p className={`${cond} mb-0 mt-2.5 text-[14px] font-bold uppercase leading-tight tracking-[2.5px] ${dark ? "text-white" : "text-(--navy)"}`}>
                            {issue.author}
                            {issue.role && <span className={`font-bold ${dark ? "text-white/60" : "text-(--fog)"}`}> · {issue.role}</span>}
                        </p>
                    )}

                    {issue.empty ? (
                        <p className={`mb-0 mt-3 text-[14px] italic ${dark ? "text-white/60" : "text-(--fog)"}`}>No content yet</p>
                    ) : (
                        <>
                            {text && (
                                <p className={`mb-0 mt-3 line-clamp-3 text-[15px] leading-[1.65] ${dark ? "text-white/75" : "text-[rgba(26,26,26,.78)]"}`}>
                                    {text}
                                </p>
                            )}
                            <div className="mt-4 flex flex-wrap items-center gap-3">
                                <a
                                    href={issuePath(issue.id)}
                                    onClick={(e) => onOpen(e, issue.id)}
                                    className={`${cond} inline-flex items-center gap-2 px-4 py-2 text-[12px] font-bold uppercase leading-none tracking-[2px] text-white no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--orange) ${
                                        dark ? "bg-(--orange) hover:bg-white hover:text-(--navy)" : "bg-(--orange) hover:bg-(--navy)"
                                    }`}
                                >
                                    Read <span aria-hidden="true">→</span>
                                </a>
                            </div>
                        </>
                    )}
                </div>
            </article>
        </li>
    );
}

export default function TransformationsJournal() {
    const { navigate } = useContext(RouterContext);
    const [saved, toggleSaved] = useSaved();
    const [query, setQuery] = useState("");
    const [type, setType] = useState("All");
    const [onlySaved, setOnlySaved] = useState(false);
    const [activeIssue, setActiveIssue] = useState("vol-2-issue-1");

    const issueMeta = ISSUES.find((i) => i.id === activeIssue);

    const open = (e, id) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        navigate(issuePath(id));
        window.scrollTo({ top: 0 });
    };

    const q = query.trim().toLowerCase();
    const visible = useMemo(
        () =>
            currentIssues.filter(
                (i) =>
                    (type === "All" || pieceType[i.id] === type) &&
                    (!onlySaved || saved.includes(i.id)) &&
                    (!q || haystack(i).includes(q))
            ),
        [q, type, onlySaved, saved]
    );
    const main = visible.filter((i) => !specialIds.includes(i.id));
    const special = visible.filter((i) => specialIds.includes(i.id));
    const intro = currentIssues.find((i) => i.id === "introduction");
    const editorBio = intro.sections[0].body.at(-1);
    const thanks = intro.sections[0].body.at(-2);
    const first = currentIssues.find((i) => i.id === "yoo");
    const filtering = q || type !== "All" || onlySaved;

    const chip = (active) =>
        `${cond} cursor-pointer border px-3.5 py-2 text-[12px] font-bold uppercase leading-none tracking-[2px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--orange) ${
            active
                ? "border-(--navy) bg-(--navy) text-white"
                : "border-[rgba(35,45,75,.3)] bg-transparent text-(--navy) hover:border-(--orange) hover:text-(--orange)"
        }`;

    return (
        <div>
            {/* Masthead */}
            <section
                className="relative min-h-[60vh] flex items-center justify-center px-6 py-16 md:py-20 text-center overflow-hidden bg-(--navy)"
                data-ocid="publications.section"
            >
                <img
                    src={jornalimg}
                    alt="Publications"
                    className="absolute inset-0 w-full h-full object-cover opacity-20"
                />
                <div className="noise-overlay absolute inset-0" />
                <div className="relative z-3 w-full flex flex-col items-center" style={{ maxWidth: 960 }}>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="font-black text-white uppercase leading-[0.9] mb-8"
                        style={{
                            fontFamily: "'Barlow Condensed', sans-serif",
                            fontSize: "clamp(48px,7vw,110px)",
                        }}
                    >
                       TRANSFORMATION JOURNAL
                    </motion.h1>
                     <div className="max-w-3xl mx-auto text-lg">
                        <p style={{ color: "rgba(255,255,255,0.95)", fontFamily: "Lora, serif" }}>
                              A Journal of Dialogue, Research, and Advocacy
                        </p>
                    </div>
                </div>
            </section>

            <main>
                <div className={`${wrap} grid gap-x-14 gap-y-10 pb-16 pt-14 lg:grid-cols-[290px_minmax(0,1fr)]`}>
                    {/* Issue card with the book cover + three entries + buttons */}
                    <aside className="lg:sticky lg:top-24 lg:self-start">
                        <BookCover className="mx-auto max-w-[260px] lg:max-w-none" />

                        {/* Three issue entries under the book */}
                        <div className="mt-8 border-t-4 border-(--orange) pt-4">
                            {ISSUES.map((iss) => {
                                const active = iss.id === activeIssue;
                                return (
                                    <button
                                        key={iss.id}
                                        type="button"
                                        onClick={() => setActiveIssue(iss.id)}
                                        aria-pressed={active}
                                        className={`group relative block cursor-pointer w-full border-b border-[rgba(35,45,75,.15)] px-3 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--orange) ${
                                            active
                                                ? "bg-(--navy) text-white"
                                                : "bg-transparent text-(--navy) hover:bg-(--cream)"
                                        }`}
                                    >
                                       
                                        <span className={`${cond} mt-1 block text-[22px] font-black uppercase leading-none ${active ? "text-white" : "text-(--navy)"}`}>
                                            {iss.volume} · {iss.issue}
                                        </span>
                                        <span className={`mt-2 block text-[13px] leading-[1.45] ${active ? "text-white/70" : "text-(--fog)"}`}>
                                            {iss.published ? `${iss.pieces} published · ${iss.guestEditor}` : `Coming soon · ${iss.guestEditor}`}
                                        </span>
                                        <span className={`${cond} mt-2 block text-[11px] font-bold uppercase tracking-[2px] ${active ? "text-(--orange)" : "text-(--fog) group-hover:text-(--orange)"}`}>
                                            {active ? "Viewing" : "View issue"} <span aria-hidden="true">→</span>
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Two buttons — only for the published issue */}
                        {/* {issueMeta.published && (
                            <div className="mt-6 flex flex-col gap-3">
                                <a
                                    href={issuePath("introduction")}
                                    onClick={(e) => open(e, "introduction")}
                                    className={`${cond} bg-(--orange) px-5 py-3 text-center text-[13px] font-bold uppercase tracking-[2px] text-white no-underline transition-colors hover:bg-(--navy)`}
                                >
                                    Read the Introduction
                                </a>
                                <a
                                    href={issuePath(first.id)}
                                    onClick={(e) => open(e, first.id)}
                                    className={`${cond} border-2 border-(--navy) px-5 py-3 text-center text-[13px] font-bold uppercase tracking-[2px] text-(--navy) no-underline transition-colors hover:bg-(--navy) hover:text-white`}
                                >
                                    Start with piece 1
                                </a>
                            </div>
                        )} */}
                    </aside>

                    {/* Contents */}
                    <section aria-labelledby="inside">
                        <p className={`${cond} mb-3 text-sm font-bold uppercase leading-none tracking-[4px] text-(--orange)`}>
                            {issueMeta.volume} · {issueMeta.issue} · {issueMeta.year}
                        </p>
                        <h2 id="inside" className={`${cond} m-0 text-[clamp(36px,5vw,60px)] font-black uppercase leading-none text-(--navy)`}>
                            Inside This Issue
                        </h2>

                        {!issueMeta.published ? (
                            <div className="mt-10 border-2 border-dashed border-[rgba(35,45,75,.25)] p-10 text-center">
                                <p className="m-0 text-[18px] italic text-(--fog)">
                                    This issue is coming soon.
                                </p>
                                <p className="m-0 mt-2 text-[14px] text-(--fog)">
                                    {issueMeta.blurb}
                                </p>
                            </div>
                        ) : (
                            <>
                                {/* search + filters */}
                                <div className="mb-2 mt-8 flex flex-col gap-4">
                                    <label className="relative block">
                                        <span className="sr-only">Search this issue</span>
                                        <svg viewBox="0 0 24 24" aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-(--fog)" fill="none" stroke="currentColor" strokeWidth="2">
                                            <circle cx="11" cy="11" r="7" />
                                            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
                                        </svg>
                                        <input
                                            type="search"
                                            value={query}
                                            onChange={(e) => setQuery(e.target.value)}
                                            placeholder="Search title, author or topic"
                                            className="w-full border-2 border-[rgba(35,45,75,.25)] bg-white py-3 pl-12 pr-4 text-[16px] text-(--ink) outline-none transition-colors placeholder:text-(--fog) focus:border-(--orange)"
                                        />
                                    </label>
                                    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by type">
                                        {["All", ...filterTypes].map((t) => (
                                            <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)} className={chip(type === t)}>
                                                {t}
                                            </button>
                                        ))}
                                    </div>
                                    <p className="m-0 text-[13px] text-(--fog)" aria-live="polite">
                                        {filtering
                                            ? `${visible.length} ${visible.length === 1 ? "piece matches" : "pieces match"}`
                                            : `${currentIssues.length} entries in this issue`}
                                        {filtering && (
                                            <button
                                                type="button"
                                                onClick={() => { setQuery(""); setType("All"); setOnlySaved(false); }}
                                                className="ml-3 cursor-pointer border-0 bg-transparent p-0 text-[13px] text-(--orange) underline"
                                            >
                                                Clear filters
                                            </button>
                                        )}
                                    </p>
                                </div>

                                {main.length > 0 && (
                                    <ol className="m-0 mt-4 list-none p-0">
                                        {main.map((i) => (
                                            <Entry key={i.id} issue={i} saved={saved.includes(i.id)} onToggle={toggleSaved} onOpen={open} />
                                        ))}
                                    </ol>
                                )}
                                {visible.length === 0 && (
                                    <p className="mt-10 border-2 border-dashed border-[rgba(35,45,75,.25)] p-8 text-center italic text-(--fog)">
                                        Nothing matches. Try a different word or clear the filters.
                                    </p>
                                )}

                                {/* About the guest editor */}
                                {!filtering && (
                                    <div className="mt-14 border-l-4 border-(--orange) bg-white p-6 md:p-8">
                                        <h3 className={`${cond} m-0 mb-3 text-[22px] font-black uppercase tracking-[1px] text-(--navy)`}>
                                            About the Guest Editor
                                        </h3>
                                        <p className="m-0 text-[15px] leading-[1.75]" dangerouslySetInnerHTML={{ __html: inline(editorBio) }} />
                                        <p className="m-0 mt-4 text-[14px] leading-[1.7] text-(--fog)" dangerouslySetInnerHTML={{ __html: inline(thanks) }} />
                                    </div>
                                )}
                            </>
                        )}
                    </section>
                </div>

                {/* Special Edition */}
                {special.length > 0 && issueMeta.published && (
                    <section className="bg-(--navy) pb-20 pt-24 text-white [clip-path:polygon(0_32px,100%_0,100%_100%,0_100%)]">
                        <div className={wrap}>
                            <div className="grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_260px]">
                                <div>
                                    <p className={`${cond} mb-3 text-[12px] font-bold uppercase leading-none tracking-[4px] text-(--orange)`}>Beyond the issue</p>
                                    <h2 className={`${cond} m-0 text-[clamp(36px,5vw,60px)] font-black uppercase leading-none text-white`}>Special Edition</h2>
                                </div>
                                <BookStack className="hidden w-full md:block" />
                            </div>
                            <ol className="m-0 mt-8 list-none p-0">
                                {special.map((i) => (
                                    <Entry key={i.id} issue={i} dark saved={saved.includes(i.id)} onToggle={toggleSaved} onOpen={open} />
                                ))}
                            </ol>
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
}