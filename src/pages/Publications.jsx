import { useContext } from "react";
import { motion } from "motion/react";
import AnimatedSection from "../components/AnimatedSection";
import OrangeTicker from "../components/OrangeTicker";
import { books } from "../data/publications";
import { currentIssues } from "../data/currentIssues";
import { RouterContext } from "../context/router";
import publicationimgae from '../assets/publicationpage.png';

// function IssueCards() {
//     const { navigate } = useContext(RouterContext);
//     return (
//         <div id="journal-issues" className="max-w-[1280px] mt-12 mx-auto px-6">
//             <div className="border-t border-[rgba(35,45,75,0.15)] pt-10">
//                 <div className="t-label mb-6">CURRENT ISSUES</div>
//                 <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))" }}>
//                     {currentIssues.map((issue, i) => (
//                         <motion.div
//                             key={issue.id}
//                             initial={{ opacity: 0, y: 24 }}
//                             whileInView={{ opacity: 1, y: 0 }}
//                             viewport={{ once: true }}
//                             transition={{ duration: 0.45, delay: i * 0.08 }}
//                             whileHover={{ y: -6 }}
//                             onClick={() => navigate(`/publications/issues/${issue.id}`)}
//                             className="cursor-pointer bg-white border border-[rgba(35,45,75,0.1)] transition-colors group overflow-hidden"
//                             data-ocid={`publications.issue.${i + 1}`}
//                         >
//                             {/* Top accent */}
//                             <div className="h-2 bg-(--orange) w-full" />
//                             <div className="p-7">
//                                 {/* Meta row */}
//                                 <div className="flex items-center gap-3 mb-4">
//                                     <span
//                                         className="bg-(--navy) text-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-[2px]"
//                                         style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
//                                     >
//                                         {issue.issue}
//                                     </span>
//                                     <span
//                                         className="text-(--fog) text-[10px] font-bold uppercase tracking-[2px]"
//                                         style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
//                                     >
//                                         {issue.tag} · {issue.year}
//                                     </span>
//                                 </div>

//                                 {/* Title */}
//                                 <h3
//                                     className="font-black text-(--navy) uppercase leading-[1.1] mb-3 group-hover:text-(--orange) transition-colors"
//                                     style={{
//                                         fontFamily: "'Barlow Condensed', sans-serif",
//                                         fontSize: "clamp(18px, 2vw, 24px)",
//                                     }}
//                                 >
//                                     {issue.title}
//                                 </h3>

//                                 {/* Author */}
//                                 <p
//                                     className="text-(--fog) uppercase tracking-[2px] text-sm font-bold mb-4"
//                                     style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
//                                 >
//                                     {issue.author}
//                                 </p>

//                                 {/* Subtitle */}
//                                 <p
//                                     className="italic text-(--fog) text-sm leading-[1.7] mb-6 line-clamp-3"
//                                     style={{ fontFamily: "Lora, serif" }}
//                                 >
//                                     {issue.subtitle}
//                                 </p>

//                                 {/* CTA */}
//                                 <span
//                                     className="text-(--orange) group-hover:text-(--navy) transition-colors font-bold uppercase no-underline tracking-[2px] text-[12px]"
//                                     style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
//                                 >
//                                     READ FULL PAPER →
//                                 </span>
//                             </div>
//                         </motion.div>
//                     ))}
//                 </div>
//             </div>
//         </div>
//     );
// }

export default function Publications() {

    return (
        <div>
            {/* Hero */}
            <section
                className="relative min-h-[60vh] flex items-center justify-center px-6 py-16 md:py-20 text-center overflow-hidden bg-(--navy)"
                data-ocid="publications.section"
            >
                <img
                    src={publicationimgae}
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
                        WORDS MATTER.
                    </motion.h1>
                    <div className="max-w-3xl mx-auto text-lg">
                        <p style={{ color: "rgba(255,255,255,0.95)", fontFamily: "Lora, serif" }}>
                            "We believe that the way we speak about rights shapes the reality
                            of rights. We reclaim language to amplify the voices of the
                            silenced."
                        </p>
                    </div>
                </div>
            </section>

            {/* Books */}
            <section className="bg-[var(--cream)] py-16 md:py-24">
                <div className="max-w-[1280px] mx-auto px-6">
                    <AnimatedSection style={{ marginBottom: 48 }}>
                        <div className="t-label mb-3">COMMUNITY PUBLICATIONS</div>
                        <OrangeTicker />
                        <p
                            className="text-[var(--fog)] mt-2 text-[16px]"
                            style={{ fontFamily: "Lora, serif" }}
                        >
                            Books produced in partnership with democratic advocates and
                            scholars worldwide.
                        </p>
                    </AnimatedSection>
                    <div
                        className="grid gap-6"
                        style={{
                            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
                        }}
                        data-ocid="publications.list"
                    >
                        {books.map((book, i) => (
                            <motion.div
                                key={book.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.08 }}
                                whileHover={{ y: -6 }}
                                className="cursor-pointer"
                                data-ocid={`publications.item.${i + 1}`}
                            >
                                {/* Book cover */}
                                <div className="bg-(--navy) aspect-[3/4] flex flex-col mb-4 border-b-4 border-(--orange)">
                                    {/* <div
                                        className="font-black text-[var(--orange)] uppercase text-center leading-[1.2]"
                                        style={{
                                            fontFamily: "'Barlow Condensed', sans-serif",
                                            fontSize: "clamp(14px, 2vw, 20px)",
                                        }}
                                    >
                                        {book.title}
                                    </div> */}
                                    <img src={book.image} alt={book.title} className="object-contain" />
                                    {/* {book.note && (
                                        <div
                                            className="mt-4 italic text-center text-[12px]"
                                            style={{
                                                fontFamily: "Lora, serif",
                                                color: "rgba(255,255,255,0.5)",
                                            }}
                                        >
                                            ({book.note})
                                        </div>
                                    )} */}
                                </div>
                                <p
                                    className="font-bold text-[var(--ink)] uppercase leading-[1.2] mb-1 text-[16px]"
                                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                                >
                                    {book.title}
                                </p>
                                <p
                                    className="italic text-[var(--fog)] mb-2 text-[13px]"
                                    style={{ fontFamily: "Lora, serif" }}
                                >
                                    {book.publisher}
                                </p>
                                <a
                                    href={book.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[var(--orange)] hover:text-(--navy) transition-colors font-bold uppercase no-underline tracking-[2px] text-[13px]"
                                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                                    data-ocid="publications.link"
                                >
                                    GET THE BOOK →
                                </a>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Transformations Journal */}
            {/* <section className="bg-white py-16 md:py-24">
                <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row gap-12 md:gap-20 items-center">
                    <div className="w-full md:w-3/5">
                        <AnimatedSection>
                            <div className="border-l-4 border-[var(--orange)] pl-8">
                                <div className="t-label mb-3">JOURNAL</div>
                                <h2 className="t-section text-[var(--navy)] mb-3">
                                    TRANSFORMATIONS
                                </h2>
                                <p
                                    className="italic text-[var(--fog)] mb-5 text-[20px]"
                                    style={{ fontFamily: "Lora, serif" }}
                                >
                                    A Journal of Dialogue, Research, and Advocacy
                                </p>
                                <p
                                    className="leading-[1.75] mb-7 max-w-[560px] text-[var(--ink)] text-[16px]"
                                    style={{ fontFamily: "Lora, serif" }}
                                >
                                    Transformations is DFP's journal hosting original research,
                                    advocacy documentation, and student scholarship at the
                                    intersection of democratic theory and practice.
                                </p>
                                <div className="flex gap-3 flex-wrap">
                                    <button
                                        type="button"
                                        className="bg-(--orange) hover:bg-transparent hover:border-2 hover:border-(--navy) hover:text-(--navy) text-white border-0 px-6 py-3 font-bold uppercase cursor-pointer rounded-sm tracking-[2px] text-[14px]"
                                        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                                        data-ocid="publications.primary_button"
                                        onClick={() =>
                                            document
                                                .getElementById("journal-issues")
                                                ?.scrollIntoView({ behavior: "smooth" })
                                        }
                                    >
                                        CURRENT ISSUES
                                    </button>
                                    <a
                                        href="https://gfptransformations.org/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-transparent hover:bg-(--orange) transition-colors hover:text-white hover:border-0 text-(--navy) border-2 border-(--navy) px-6 py-3 font-bold uppercase no-underline rounded-sm inline-block tracking-[2px] text-[14px]"
                                        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                                        data-ocid="publications.secondary_button"
                                    >
                                        FULL ARCHIVE →
                                    </a>
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>

                    <div className="w-full md:w-2/5 mt-4 md:mt-0">
                        <AnimatedSection delay={0.2}>
                            <div className="bg-(--navy) px-6 py-12 text-center shadow-lg">
                                <div
                                    className="font-black text-white uppercase leading-none mb-4"
                                    style={{
                                        fontFamily: "'Barlow Condensed', sans-serif",
                                        fontSize: "clamp(32px, 4vw, 56px)",
                                    }}
                                >
                                    TRANSFORMATIONS
                                </div>
                                <div
                                    className="italic text-[var(--fog)] mb-6 text-[14px]"
                                    style={{ fontFamily: "Lora, serif" }}
                                >
                                    A Journal of Dialogue,
                                    <br />
                                    Research, and Advocacy
                                </div>
                                <div
                                    className="border-t-2 border-(--orange) pt-4 font-bold text-(--orange) tracking-[3px] text-[13px]"
                                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                                >
                                    DEMOCRATIC FUTURES PROJECT
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>
                </div>

           
                <IssueCards />
            </section> */}

            {/* Podcast */}
            <section className="flex flex-col md:flex-row min-h-[480px]">
                {/* Left */}
                <div
                    className="noise-overlay bg-[var(--navy)] px-16 py-16 flex flex-col justify-center w-full md:w-3/5"
                >
                    <div className="t-label mb-3">PODCAST</div>
                    <OrangeTicker />
                    <h2 className="t-section text-white mb-4">THE POWER OF MANY</h2>
                    <p
                        className="italic leading-[1.6] mb-2 text-[18px]"
                        style={{
                            fontFamily: "Lora, serif",
                            color: "rgba(255,255,255,0.8)",
                        }}
                    >
                        Conversations with democratic advocates, researchers, and movement
                        leaders from around the world.
                    </p>
                    <p
                        className="text-[var(--fog)] mb-6 text-[14px]"
                        style={{ fontFamily: "Lora, serif" }}
                    >
                        Produced by Roberto Armengol
                    </p>
                    <div className="flex gap-3 flex-wrap mb-6">
                        <a
                            href="https://global.virginia.edu/power-of-many"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-(--orange) hover:bg-transparent hover:border-2 hover:border-white text-white border-0 px-7 py-3 font-bold uppercase no-underline rounded-sm tracking-[2px] text-[14px]"
                            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                            data-ocid="publications.primary_button"
                        >
                            LISTEN NOW →
                        </a>
                    </div>
                    <p
                        className="text-[var(--fog)] text-lg"
                        style={{ fontFamily: "Lora, serif" }}
                    >

                        <a
                            href="https://medialab.virginia.edu/democracyindanger"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--orange)] underline"
                        >
                            Democracy in Danger
                        </a>{" "}
                        <br />

                        "A predecessor podcast on the rise of illiberal and autocratic regimes."
                    </p>
                </div>

                {/* Right */}
                <div
                    className="bg-[var(--cream)] px-6 py-16 flex flex-col items-center justify-center gap-8 w-full md:w-2/5"
                >
                    <div className="w-[180px] h-[180px] md:w-[220px] md:h-[220px] rounded-full bg-[var(--navy)] flex flex-col items-center justify-center p-6 shrink-0">
                        <div
                            className="font-black text-white uppercase text-center leading-[1.1] mb-2 text-[22px]"
                            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                        >
                            THE POWER OF MANY
                        </div>
                        <div
                            className="font-bold text-[var(--orange)] tracking-[3px] uppercase text-[11px]"
                            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                        >
                            DFP · PODCAST
                        </div>
                    </div>
                    <div className="waveform">
                        <div
                            className="waveform-bar"
                            style={{ height: 24, animationDelay: "0s" }}
                        />
                        <div
                            className="waveform-bar"
                            style={{ height: 40, animationDelay: "0.1s" }}
                        />
                        <div
                            className="waveform-bar"
                            style={{ height: 32, animationDelay: "0.2s" }}
                        />
                        <div
                            className="waveform-bar"
                            style={{ height: 48, animationDelay: "0.3s" }}
                        />
                        <div
                            className="waveform-bar"
                            style={{ height: 36, animationDelay: "0.4s" }}
                        />
                        <div
                            className="waveform-bar"
                            style={{ height: 28, animationDelay: "0.5s" }}
                        />
                        <div
                            className="waveform-bar"
                            style={{ height: 44, animationDelay: "0.6s" }}
                        />
                        <div
                            className="waveform-bar"
                            style={{ height: 38, animationDelay: "0.7s" }}
                        />
                        <div
                            className="waveform-bar"
                            style={{ height: 32, animationDelay: "0.8s" }}
                        />
                        <div
                            className="waveform-bar"
                            style={{ height: 48, animationDelay: "0.9s" }}
                        />
                        <div
                            className="waveform-bar"
                            style={{ height: 24, animationDelay: "1.0s" }}
                        />
                        <div
                            className="waveform-bar"
                            style={{ height: 40, animationDelay: "1.1s" }}
                        />
                    </div>
                </div>
            </section>
        </div>
    );
}
