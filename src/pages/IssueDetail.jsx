import { useContext } from "react";
import { motion } from "motion/react";
import { currentIssues } from "../data/currentIssues";
import { RouterContext } from "../context/router";

export default function IssueDetail({ issueId }) {
    const { navigate } = useContext(RouterContext);
    const issue = currentIssues.find((i) => i.id === issueId);

    if (!issue) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center">
                <p
                    className="text-[var(--fog)] text-[20px]"
                    style={{ fontFamily: "Lora, serif" }}
                >
                    Issue not found.
                </p>
                <button
                    onClick={() => navigate("/publications")}
                    className="mt-6 text-(--orange) font-bold uppercase tracking-[2px] text-[13px] cursor-pointer border-none bg-transparent"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                    ← BACK TO PUBLICATIONS
                </button>
            </div>
        );
    }

    return (
        <div>
            {/* Hero */}
            <section className="relative bg-[var(--navy)] text-white pt-16 pb-20 px-6 overflow-hidden">
                {/* Decorative noise */}
                <div className="noise-overlay absolute inset-0" />

                {/* Accent bar */}
                <div className="absolute left-0 top-0 h-full w-1" />

                <div className="relative z-10 max-w-[1000px] mx-auto px-6">
                    {/* Back link */}
                    <motion.button
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4 }}
                        onClick={() => navigate("/publications")}
                        className="flex items-center gap-2 text-(--orange) font-bold uppercase tracking-[2px] text-[12px] cursor-pointer border-none bg-transparent mb-8 hover:opacity-70 transition-opacity"
                        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                    >
                        ← TRANSFORMATIONS JOURNAL
                    </motion.button>

                    {/* Meta */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="flex flex-wrap items-center gap-3 mb-6"
                    >
                        <span
                            className="bg-(--orange) text-white px-3 py-1 font-bold uppercase tracking-[2px] text-[11px]"
                            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                        >
                            {issue.issue}
                        </span>
                        <span
                            className="text-[rgba(255,255,255,0.5)] uppercase tracking-[2px] text-[11px]"
                            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                        >
                            {issue.tag}
                        </span>
                        <span
                            className="text-[rgba(255,255,255,0.5)] uppercase tracking-[2px] text-[11px]"
                            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                        >
                            {issue.year}
                        </span>
                    </motion.div>

                    {/* Title */}
                    <motion.h1
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="font-black text-white uppercase leading-[0.95] mb-5"
                        style={{
                            fontFamily: "'Barlow Condensed', sans-serif",
                            fontSize: "clamp(32px, 5.5vw, 72px)",
                        }}
                    >
                        {issue.title}
                    </motion.h1>

                    {/* Author */}
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.22 }}
                        className="font-bold uppercase tracking-[3px] text-[12px] mb-6"
                        style={{
                            fontFamily: "'Barlow Condensed', sans-serif",
                            color: "rgba(255,255,255,0.55)",
                        }}
                    >
                        BY {issue.author}
                    </motion.p>

                    {/* Subtitle / abstract */}
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.28 }}
                        className="italic leading-[1.75] max-w-[640px] text-[18px]"
                        style={{
                            fontFamily: "Lora, serif",
                            color: "rgba(255,255,255,0.82)",
                        }}
                    >
                        {issue.subtitle}
                    </motion.p>
                </div>
            </section>

            {/* Article body */}
            <section className="bg-white py-16 md:py-24">
                <div className="max-w-[900px] mx-auto px-6">
                    {issue.sections.map((section, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 28 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.55, delay: idx * 0.05 }}
                            className="mb-12"
                        >
                            {section.heading && (
                                <h2
                                    className="font-black text-[var(--navy)] uppercase mb-5"
                                    style={{
                                        fontFamily: "'Barlow Condensed', sans-serif",
                                        fontSize: "clamp(20px, 2.8vw, 30px)",
                                        borderLeft: "4px solid var(--orange)",
                                        paddingLeft: "16px",
                                    }}
                                >
                                    {section.heading}
                                </h2>
                            )}
                            {section.body.split("\n\n").map((para, pIdx) => (
                                <p
                                    key={pIdx}
                                    className="leading-[1.85] text-[var(--ink)] text-[16.5px] mb-5"
                                    style={{ fontFamily: "Lora, serif" }}
                                >
                                    {para.trim()}
                                </p>
                            ))}
                        </motion.div>
                    ))}

                    {/* Divider */}
                    <div className="border-t-2 border-[var(--orange)] my-14" />

                    {/* Bibliography */}
                    {issue.bibliography && issue.bibliography.length > 0 && (
                        <div>
                            <h3
                                className="font-black uppercase text-[var(--navy)] mb-6 tracking-[2px] text-[16px]"
                                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                            >
                                BIBLIOGRAPHY
                            </h3>
                            <ol className="list-none m-0 p-0 space-y-3">
                                {issue.bibliography.map((ref) => (
                                    <li
                                        key={ref.num}
                                        className="flex gap-3 text-[13.5px] leading-[1.65]"
                                        style={{
                                            fontFamily: "Lora, serif",
                                            color: "var(--fog)",
                                        }}
                                    >
                                        <span
                                            className="font-bold text-[var(--orange)] shrink-0 text-[12px] mt-[2px]"
                                            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                                        >
                                            {ref.num}.
                                        </span>
                                        <span>
                                            {ref.text}{" "}
                                            {ref.url && (
                                                <a
                                                    href={ref.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-(--orange) underline break-all"
                                                >
                                                    {ref.url}
                                                </a>
                                            )}
                                        </span>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    )}

                    {/* Back button */}
                    <div className="mt-14">
                        <button
                            onClick={() => navigate("/publications")}
                            className="bg-(--navy) hover:bg-(--orange) transition-colors text-white px-7 py-3 font-bold uppercase cursor-pointer rounded-sm tracking-[2px] text-[14px] border-none"
                            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                        >
                            ← BACK TO PUBLICATIONS
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
