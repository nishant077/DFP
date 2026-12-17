import { useContext, useEffect, useRef, useState } from "react";
import { RouterContext } from "../context/router";
import { BookCover, BookStack } from "./Books";
import Blocks from "../components/Blocks";
import { inline } from "../utils/inline";
import { findPiece, issueLabel } from "../data/journalIssues";
import { citation, contentsPath, issuePath, readingMinutes, rememberIssue, typeOf } from "../utils/issues";

const cond = "font-[family-name:Barlow_Condensed,sans-serif]";
const wrap = "mx-auto w-full max-w-[1120px] px-6";
const grid = `${wrap} grid gap-x-10 min-[960px]:grid-cols-[200px_minmax(0,720px)]`;
const secTitle = `${cond} mb-[18px] mt-16 text-[24px] font-black uppercase tracking-[2px] text-(--navy)`;
const pnLink = "group block py-11 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-(--orange) print:hidden";
const tool = `${cond} inline-flex cursor-pointer items-center gap-1.5 border border-[rgba(35,45,75,.25)] bg-white px-3 py-2 text-[12px] font-bold uppercase leading-none tracking-[1.5px] text-(--navy) transition-colors hover:border-(--orange) hover:text-(--orange) disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[rgba(35,45,75,.25)] disabled:hover:text-(--navy) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--orange)`;
const SIZES = [16, 18, 20, 22];

export default function IssueDetail({ issueId }) {
    const { navigate } = useContext(RouterContext);
    const found = findPiece(issueId);
    const issue = found?.piece;
    const vol = found?.vol;
    const siblings = vol?.pieces ?? [];
    const index = found?.index ?? -1;
    const [sizeIdx, setSizeIdx] = useState(1);
    const [copied, setCopied] = useState(false);
    const [active, setActive] = useState(0);
    const crack = useRef(null);

    useEffect(() => { if (vol) rememberIssue(vol.id); }, [vol?.id]);

    // growing crack in the left margin
    useEffect(() => {
        const f = () => {
            const d = document.documentElement;
            const max = d.scrollHeight - window.innerHeight;
            if (crack.current) crack.current.style.transform = `scaleY(${max > 0 ? window.scrollY / max : 0})`;
        };
        f();
        window.addEventListener("scroll", f, { passive: true });
        return () => window.removeEventListener("scroll", f);
    }, [issueId]);

    // highlight the section being read
    useEffect(() => {
        if (!issue) return;
        const nodes = issue.sections.map((_, i) => document.getElementById(`sec-${i}`)).filter(Boolean);
        const io = new IntersectionObserver(
            (es) => es.forEach((e) => e.isIntersecting && setActive(Number(e.target.id.slice(4)))),
            { rootMargin: "-20% 0px -70% 0px" }
        );
        nodes.forEach((n) => io.observe(n));
        return () => io.disconnect();
    }, [issue]);

    useEffect(() => { setActive(0); setCopied(false); }, [issueId]);

    const go = (e, path) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        navigate(path);
        window.scrollTo({ top: 0 });
    };
    const onClick = (e) => {
        const b = e.target.closest?.(".fnref");
        if (b) document.getElementById(`fn-${b.dataset.fn}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    const jump = (id) => (e) => {
        e.preventDefault();
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    const copyCitation = async () => {
        const text = citation(issue, vol);
        try {
            await navigator.clipboard.writeText(text);
        } catch {
            const t = document.createElement("textarea");
            t.value = text;
            document.body.appendChild(t);
            t.select();
            document.execCommand("copy");
            t.remove();
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (!issue) {
        return (
            <div className={`${wrap} py-16`}>
                <p className="text-[18px] italic text-(--fog)">Piece not found.</p>
                <a href={contentsPath} onClick={(e) => go(e, contentsPath)} className="text-(--orange) underline">Back to Inside This Issue</a>
            </div>
        );
    }

    const prev = siblings[index - 1];
    const next = siblings[index + 1];
    const type = typeOf(issue);
    const n = type === "Introduction" ? "0" : issue.label;
    const mins = readingMinutes(issue);
    const headings = issue.sections.map((s, i) => ({ s, i })).filter(({ s }) => s.heading && s.level !== 3);
    const bodySize = SIZES[sizeIdx];

    return (
        <div className="bg-white" onClick={onClick}>
            <div aria-hidden="true" className="fixed bottom-0 left-0 top-0 z-40 w-1 bg-[rgba(255,95,0,.18)] print:hidden">
                <i ref={crack} className="block h-full origin-top bg-(--orange)" style={{ transform: "scaleY(0)" }} />
            </div>

            <div className="flex justify-between gap-4 bg-(--navy) py-4 pl-7 pr-6 print:hidden">
                <a href={contentsPath} onClick={(e) => go(e, contentsPath)} className={`${cond} text-[12px] font-bold uppercase leading-none tracking-[2px] text-white no-underline hover:text-(--orange)`}>
                    ← Inside This Issue
                </a>
                <span className={`${cond} text-[12px] font-bold uppercase leading-none tracking-[2px] text-white/60`}>
                    Transformations Journal · {[issueLabel(vol), vol.year].filter(Boolean).join(" · ")}
                </span>
            </div>

            <header className="bg-(--cream) pb-[88px] pt-12 [clip-path:polygon(0_0,100%_0,100%_calc(100%_-_40px),0_100%)] print:bg-white print:pb-6 print:[clip-path:none]">
                <div className={grid}>
                    <span aria-hidden="true" className={`${cond} text-[clamp(96px,16vw,190px)] font-black leading-[.8] text-transparent [-webkit-text-stroke:2px_var(--orange)]`}>
                        {n}
                    </span>
                    <div>
                        <p className={`${cond} mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] font-bold uppercase leading-none tracking-[2px]`}>
                            <span className="bg-(--navy) px-2 py-1 text-white">{type}</span>
                            {issue.group && issue.group.toLowerCase() !== `${type.toLowerCase()}s` && <span className="text-(--navy)">{issue.group}</span>}
                            {issue.tag && issue.tag !== type && <span className="text-(--orange)">{issue.tag}</span>}
                            {mins > 0 && <span className="text-(--fog)">{mins} min read</span>}
                        </p>
                        <h1 className={`${cond} mb-[22px] mt-0 text-[clamp(34px,5.4vw,66px)] font-black uppercase leading-[.97] text-(--navy)`}>{issue.title}</h1>
                        {issue.titleAlt && (
                            <p className="mb-[22px] mt-0 text-[clamp(18px,2vw,24px)] italic leading-[1.3] text-(--fog)">{issue.titleAlt}</p>
                        )}
                        {issue.author && (
                            <p className={`${cond} m-0 text-[15px] font-bold uppercase leading-[1.4] tracking-[2.5px] text-(--navy)`}>
                                {issue.role ? <span className="text-(--fog)">{issue.role} </span> : "By "}
                                {issue.author}
                            </p>
                        )}
                        {issue.affiliation && <p className="m-0 mt-1 text-[14px] italic text-(--fog)">{issue.affiliation}</p>}
                        {issue.subtitle && (
                            <p className="mt-9 border-l-4 border-(--orange) pl-[22px] text-[clamp(18px,2vw,22px)] italic leading-[1.6] text-(--navy)">{issue.subtitle}</p>
                        )}
                        {issue.keywords?.length > 0 && (
                            <ul className="m-0 mt-6 flex list-none flex-wrap gap-2 p-0" aria-label="Keywords">
                                {issue.keywords.map((k) => (
                                    <li key={k} className={`${cond} border border-[rgba(35,45,75,.3)] px-2.5 py-1.5 text-[12px] font-bold uppercase leading-none tracking-[1.5px] text-(--navy)`}>{k}</li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </header>

            <div className={grid}>
                {/* side rail: section list + small book cover */}
                <aside className="hidden min-[960px]:block print:hidden">
                    <div className="sticky top-24">
                        {headings.length > 0 && (
                            <nav aria-label="In this piece" className="border-l border-[rgba(35,45,75,.2)] pl-4">
                                <p className={`${cond} mb-3 mt-0 text-[12px] font-bold uppercase leading-none tracking-[2px] text-(--fog)`}>In this piece</p>
                                <ul className="m-0 max-h-[55vh] list-none space-y-2.5 overflow-y-auto p-0">
                                    {headings.map(({ s, i }) => (
                                        <li key={i}>
                                            <a
                                                href={`#sec-${i}`}
                                                onClick={jump(`sec-${i}`)}
                                                className={`block text-[14px] leading-[1.35] no-underline transition-colors hover:text-(--orange) ${active === i ? "font-bold text-(--orange)" : "text-(--navy)"}`}
                                            >
                                                {s.heading}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        )}
                        <a href={contentsPath} onClick={(e) => go(e, contentsPath)} aria-label="Back to the issue" className="mt-8 block w-28">
                            <BookCover volNo={vol.volNo} issueNo={vol.issueNo} year={vol.year} tone={vol.tone} />
                        </a>
                    </div>
                </aside>

                <div>
                   

                    {issue.sections.length === 0 ? (
                        <div className="py-14 text-center">
                            <BookStack className="mx-auto mb-6 w-64 opacity-90" />
                            <p className="m-0 text-[18px] italic text-(--fog)">This piece has no content yet.</p>
                        </div>
                    ) : (
                        <article className="pb-2 pt-10">
                            {issue.sections.map((s, i) => (
                                <section key={i} id={`sec-${i}`} className="scroll-mt-36">
                                    {s.heading &&
                                        (s.level === 3 ? (
                                            <h3 className={`${cond} mb-3.5 mt-9 text-[22px] font-bold uppercase tracking-[1px] text-(--navy)`}>{s.heading}</h3>
                                        ) : (
                                            <h2 className={`${cond} mb-5 mt-14 text-[clamp(26px,3vw,36px)] font-black uppercase leading-[1.05] text-(--navy) before:mb-4 before:block before:h-1 before:w-14 before:bg-(--orange) before:content-['']`}>
                                                {s.heading}
                                            </h2>
                                        ))}
                                    <Blocks body={s.body} size={bodySize} />
                                </section>
                            ))}
                        </article>
                    )}

                    {issue.footnotes.length > 0 && (
                        <section>
                            <h2 className={secTitle}>Notes</h2>
                            <ol className="m-0 list-decimal pl-7 text-[14px] leading-[1.7] text-(--fog)">
                                {issue.footnotes.map((f) => (
                                    <li key={f.n} id={`fn-${f.n}`} value={f.n} className="mb-2 scroll-mt-36">
                                        <span dangerouslySetInnerHTML={{ __html: inline(f.text) }} />
                                    </li>
                                ))}
                            </ol>
                        </section>
                    )}

                    {issue.bibliography.length > 0 && (
                        <section>
                            <h2 className={secTitle}>Bibliography</h2>
                            <ol className={`m-0 text-[14px] leading-[1.7] text-(--fog) ${issue.bibNumbered ? "list-decimal pl-7" : "list-none p-0"}`}>
                                {issue.bibliography.map((b, i) => (
                                    <li key={i} className="mb-2.5" dangerouslySetInnerHTML={{ __html: inline(b) }} />
                                ))}
                            </ol>
                        </section>
                    )}

                    {!issue.empty && (
                        <section className="mt-16 border-l-4 border-(--orange) bg-(--cream) p-6 md:p-8">
                            <h2 className={`${cond} m-0 mb-3 text-[20px] font-black uppercase tracking-[2px] text-(--navy)`}>How to cite</h2>
                            <p className="m-0 text-[15px] leading-[1.75]">{citation(issue, vol)}</p>
                            <button type="button" onClick={copyCitation} className={`${tool} mt-4 print:hidden`}>{copied ? "Copied ✓" : "Copy citation"}</button>
                        </section>
                    )}
                </div>
            </div>

            <nav aria-label="More in this issue" className="mt-[72px] grid md:grid-cols-2 print:hidden">
                <a
                    href={prev ? issuePath(prev.id) : contentsPath}
                    onClick={(e) => go(e, prev ? issuePath(prev.id) : contentsPath)}
                    className={`${pnLink} bg-(--cream) pl-[max(24px,calc((100vw_-_1120px)/2_+_24px))] pr-6 text-(--navy) no-underline md:pr-8`}
                >
                    <small className={`${cond} mb-2.5 block text-[12px] font-bold uppercase leading-none tracking-[2px] text-(--orange)`}>{prev ? "Previous" : "Start"}</small>
                    <span className="block text-[19px] leading-[1.4] decoration-(--orange) decoration-2 underline-offset-4 group-hover:underline">{prev ? prev.title : "Inside This Issue"}</span>
                </a>
                <a
                    href={next ? issuePath(next.id) : contentsPath}
                    onClick={(e) => go(e, next ? issuePath(next.id) : contentsPath)}
                    className={`${pnLink} bg-(--navy) pl-6 pr-[max(24px,calc((100vw_-_1120px)/2_+_24px))] text-white no-underline md:pl-8 md:text-right`}
                >
                    <small className={`${cond} mb-2.5 block text-[12px] font-bold uppercase leading-none tracking-[2px] text-(--orange)`}>{next ? "Next" : "End"}</small>
                    <span className="block text-[19px] leading-[1.4] decoration-(--orange) decoration-2 underline-offset-4 group-hover:underline">{next ? next.title : "Back to Inside This Issue"}</span>
                </a>
            </nav>
        </div>
    );
}