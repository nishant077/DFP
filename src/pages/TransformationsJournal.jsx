import { useContext, useMemo, useState } from "react";
import { motion } from "motion/react";
import { RouterContext } from "../context/router";
import { BookCover, BookStack } from "./Books";
import { inline } from "../utils/inline";
import jornalimg from "../assets/journal.jpg";
import { defaultIssueId, journalIssues } from "../data/journalIssues";
import {
    excerpt, haystack, isSpecial, issuePath, readingMinutes, recallIssue, rememberIssue, typeOf,
} from "../utils/issues";

const cond = "font-[family-name:Barlow_Condensed,sans-serif]";
const wrap = "mx-auto w-full max-w-[1120px] px-6";

function Entry({ issue, dark, onOpen }) {
    const type = typeOf(issue);
    const n = type === "Introduction" ? "0" : issue.label;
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
                        <span className={`px-2 py-1 text-white ${dark ? "bg-(--orange)" : "bg-(--navy)"}`}>{type}</span>
                        {!issue.empty && issue.tag !== type && <span className="text-(--orange)">{issue.tag}</span>}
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
                            {issue.role && <span className={dark ? "text-white/60" : "text-(--fog)"}>{issue.role} </span>}
                            {issue.author}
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
    const [query, setQuery] = useState("");
    const [type, setType] = useState("All");
    const [activeIssue, setActiveIssue] = useState(() => {
        const last = recallIssue();
        return journalIssues.some((v) => v.id === last) ? last : defaultIssueId;
    });

    const issueMeta = journalIssues.find((v) => v.id === activeIssue);
    const pieces = issueMeta.pieces;

    const chooseIssue = (id) => {
        setActiveIssue(id);
        rememberIssue(id);
        setQuery("");
        setType("All");
    };

    const open = (e, id) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        navigate(issuePath(id));
        window.scrollTo({ top: 0 });
    };

    const q = query.trim().toLowerCase();
    const types = useMemo(
        () => [...new Set(pieces.filter((p) => !p.empty && !["Introduction", "Special Introduction"].includes(typeOf(p))).map(typeOf))],
        [pieces]
    );
    const visible = useMemo(
        () => pieces.filter((i) => (type === "All" || typeOf(i) === type) && (!q || haystack(i).includes(q))),
        [pieces, q, type]
    );
    const main = visible.filter((i) => !isSpecial(i));
    const special = visible.filter(isSpecial);
    const filtering = q || type !== "All";

    // consecutive pieces that share a `group` (e.g. the printed sections of Vol 1 · Issue 1)
    const groups = [];
    main.forEach((p) => {
        const key = p.group || "";
        const last = groups[groups.length - 1];
        if (last && last.key === key) last.items.push(p);
        else groups.push({ key, items: [p] });
    });
    let sectionNo = 0;

    // "About the Guest Editor" (Vol 2): last two paragraphs of the Introduction
    const intro = pieces.find((i) => typeOf(i) === "Introduction");
    const introBody = intro?.sections[0]?.body || [];
    const editorBio = issueMeta.bioFromIntro ? introBody.at(-1) : null;
    const thanks = issueMeta.bioFromIntro ? introBody.at(-2) : null;
    const count = pieces.filter((i) => !i.empty).length;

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
                <img src={jornalimg} alt="Publications" className="absolute inset-0 w-full h-full object-cover opacity-20" />
                <div className="noise-overlay absolute inset-0" />
                <div className="relative z-3 w-full flex flex-col items-center" style={{ maxWidth: 960 }}>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="font-black text-white uppercase leading-[0.9] mb-8"
                        style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(48px,7vw,110px)" }}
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
                    {/* Book cover + issue shelf */}
                    <aside className="lg:sticky lg:top-24 lg:self-start">
                        <BookCover
                            key={issueMeta.id}
                            className="mx-auto max-w-[260px] lg:max-w-none"
                            volNo={issueMeta.volNo}
                            issueNo={issueMeta.issueNo}
                            year={issueMeta.year}
                            tone={issueMeta.tone}
                        />

                        <div className="mt-8 border-t-4 border-(--orange) pt-4" role="group" aria-label="Choose an issue">
                            {journalIssues.map((iss) => {
                                const active = iss.id === activeIssue;
                                const n = iss.pieces.filter((p) => !p.empty).length;
                                return (
                                    <button
                                        key={iss.id}
                                        type="button"
                                        onClick={() => chooseIssue(iss.id)}
                                        aria-pressed={active}
                                        className={`group relative block w-full cursor-pointer border-b border-l-4 border-b-[rgba(35,45,75,.15)] px-3 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--orange) ${
                                            active ? "border-l-(--orange) bg-(--navy) text-white" : "border-l-transparent bg-transparent text-(--navy) hover:border-l-(--orange) hover:bg-(--cream)"
                                        }`}
                                    >
                                        <span className={`${cond} mt-1 block text-[22px] font-black uppercase leading-none ${active ? "text-white" : "text-(--navy)"}`}>
                                            {iss.volume} · {iss.issue}
                                        </span>
                                        <span className={`mt-2 block text-[13px] leading-[1.45] ${active ? "text-white/70" : "text-(--fog)"}`}>
                                            {iss.published
                                                ? `${n} pieces${iss.year ? ` · ${iss.year}` : ""}${iss.guestEditor ? ` · ${iss.guestEditor}` : ""}`
                                                : "Coming soon"}
                                        </span>
                                        <span className={`${cond} mt-2 block text-[11px] font-bold uppercase tracking-[2px] ${active ? "text-(--orange)" : "text-(--fog) group-hover:text-(--orange)"}`}>
                                            {active ? "Viewing" : "View issue"} <span aria-hidden="true">→</span>
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </aside>

                    {/* Contents */}
                    <section aria-labelledby="inside">
                        <motion.div key={issueMeta.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                            <p className={`${cond} mb-3 text-sm font-bold uppercase leading-none tracking-[4px] text-(--orange)`}>
                                {[issueMeta.volume, issueMeta.issue, issueMeta.year].filter(Boolean).join(" · ")}
                                {issueMeta.current ? " · Current Issue" : ""}
                            </p>
                            <h2 id="inside" className={`${cond} m-0 text-[clamp(36px,5vw,60px)] font-black uppercase leading-none text-(--navy)`}>
                                Inside This Issue
                            </h2>

                            {!issueMeta.published ? (
                                <div className="mt-10 border-2 border-dashed border-[rgba(35,45,75,.25)] p-10 text-center">
                                    <BookStack className="mx-auto mb-5 w-48 opacity-90" />
                                    <p className="m-0 text-[18px] italic text-(--fog)">This issue is coming soon.</p>
                                    <p className="m-0 mt-2 text-[14px] text-(--fog)">{issueMeta.blurb}</p>
                                </div>
                            ) : (
                                <>
                                    {/* about this issue (call for papers text) */}
                                    {issueMeta.about && !filtering && (
                                        <div className="mt-8 border-l-4 border-(--orange) bg-white p-6 md:p-8">
                                            {issueMeta.aboutTitle && (
                                                <h3 className={`${cond} m-0 mb-3 text-[22px] font-black uppercase tracking-[1px] text-(--navy)`}>{issueMeta.aboutTitle}</h3>
                                            )}
                                            {issueMeta.about.map((t, k) => (
                                                <p key={k} className={`m-0 text-[15px] leading-[1.75] ${k ? "mt-4" : ""}`} dangerouslySetInnerHTML={{ __html: inline(t) }} />
                                            ))}
                                        </div>
                                    )}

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
                                        {types.length > 1 && (
                                            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by type">
                                                {["All", ...types].map((t) => (
                                                    <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)} className={chip(type === t)}>
                                                        {t}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                        <p className="m-0 text-[13px] text-(--fog)" aria-live="polite">
                                            {filtering
                                                ? `${visible.length} ${visible.length === 1 ? "piece matches" : "pieces match"}`
                                                : `${pieces.length} entries in this issue`}
                                            {filtering && (
                                                <button
                                                    type="button"
                                                    onClick={() => { setQuery(""); setType("All"); }}
                                                    className="ml-3 cursor-pointer border-0 bg-transparent p-0 text-[13px] text-(--orange) underline"
                                                >
                                                    Clear filters
                                                </button>
                                            )}
                                        </p>
                                    </div>

                                    {groups.map((g, gi) => (
                                        <div key={gi}>
                                            {g.key && (
                                                <div className="mb-1 mt-12 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b-4 border-(--navy) pb-3">
                                                    <span className={`${cond} text-[12px] font-bold uppercase leading-none tracking-[4px] text-(--orange)`}>Section {++sectionNo}</span>
                                                    <h3 className={`${cond} m-0 text-[clamp(22px,3vw,32px)] font-black uppercase leading-none text-(--navy)`}>{g.key}</h3>
                                                </div>
                                            )}
                                            <ol className={`m-0 list-none p-0 ${g.key ? "" : "mt-4"}`}>
                                                {g.items.map((i) => <Entry key={i.id} issue={i} onOpen={open} />)}
                                            </ol>
                                        </div>
                                    ))}
                                    {visible.length === 0 && (
                                        <p className="mt-10 border-2 border-dashed border-[rgba(35,45,75,.25)] p-8 text-center italic text-(--fog)">
                                            Nothing matches. Try a different word or clear the filters.
                                        </p>
                                    )}

                                    {/* About the guest editor */}
                                    {editorBio && !filtering && (
                                        <div className="mt-14 border-l-4 border-(--orange) bg-white p-6 md:p-8">
                                            <h3 className={`${cond} m-0 mb-3 text-[22px] font-black uppercase tracking-[1px] text-(--navy)`}>About the Guest Editor</h3>
                                            <p className="m-0 text-[15px] leading-[1.75]" dangerouslySetInnerHTML={{ __html: inline(editorBio) }} />
                                            <p className="m-0 mt-4 text-[14px] leading-[1.7] text-(--fog)" dangerouslySetInnerHTML={{ __html: inline(thanks) }} />
                                        </div>
                                    )}
                                </>
                            )}
                        </motion.div>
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
                                {special.map((i) => <Entry key={i.id} issue={i} dark onOpen={open} />)}
                            </ol>
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
}