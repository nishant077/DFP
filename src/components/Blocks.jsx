import { inline, splitSpeaker } from "../utils/inline";

const cond = "font-[family-name:Barlow_Condensed,sans-serif]";
const CAPTION = /^\*\*(Photo|Visual)/;
const CREDIT = /^\*\*(Generations For Peace|Fund for Peace)/;
const html = (s) => ({ __html: inline(s) });

/** Renders a section body: paragraphs, speaker lines, lists, quotes/verse and figures. */
export default function Blocks({ body, size = 18 }) {
    const out = [];
    let i = 0;
    while (i < body.length) {
        const p = body[i];

        const img = p.match(/^!\[(.*?)\]\((.+)\)$/);
        if (img) {
            let j = i + 1;
            if (body[j] && CAPTION.test(body[j])) j++; // caption text is already in the alt
            const isCaption = /^(Photo|Visual|Figure|Fig\.)/i.test(img[1]); // other alt text is for screen readers only
            let credit = "";
            if (body[j] && CREDIT.test(body[j])) credit = body[j++];
            out.push(
                <figure key={i} className="my-9 mx-0">
                    <img src={img[2]} alt={img[1]} loading="lazy" className="block h-auto w-full border border-[rgba(35,45,75,.15)]" />
                    {((isCaption && img[1]) || credit) && (
                        <figcaption className="mt-3 border-l-4 border-(--orange) pl-3 text-[14px] leading-[1.55] text-(--fog)">
                            {isCaption && img[1] && <span className="font-bold text-(--navy)">{img[1]}</span>}
                            {credit && <span className="block" dangerouslySetInnerHTML={html(credit)} />}
                        </figcaption>
                    )}
                </figure>
            );
            i = j;
            continue;
        }

        if (/^- /.test(p)) {
            const items = [];
            while (i < body.length && /^- /.test(body[i])) items.push(body[i++].slice(2));
            out.push(
                <ul key={i} className="mb-[1.2em] mt-0 list-disc space-y-2 pl-7 leading-[1.8]" style={{ fontSize: size }}>
                    {items.map((t, k) => <li key={k} dangerouslySetInnerHTML={html(t)} />)}
                </ul>
            );
            continue;
        }
        if (/^\d+\. /.test(p)) {
            const start = parseInt(p, 10);
            const items = [];
            while (i < body.length && /^\d+\. /.test(body[i])) items.push(body[i++].replace(/^\d+\.\s+/, ""));
            out.push(
                <ol key={i} start={start} className="mb-[1.2em] mt-0 list-decimal space-y-2 pl-7 leading-[1.8]" style={{ fontSize: size }}>
                    {items.map((t, k) => <li key={k} dangerouslySetInnerHTML={html(t)} />)}
                </ol>
            );
            continue;
        }

        if (p.startsWith("> ")) {
            const verse = p.includes("\n");
            out.push(
                <blockquote
                    key={i}
                    className={`mx-0 mb-[1.2em] mt-0 border-l-4 pl-5 leading-[1.8] ${
                        verse ? "whitespace-pre-line border-(--orange) italic" : "border-[rgba(35,45,75,.3)] text-[rgba(26,26,26,.85)]"
                    }`}
                    style={{ fontSize: size }}
                    dangerouslySetInnerHTML={html(p.slice(2))}
                />
            );
            i++;
            continue;
        }

        const { speaker, rest } = splitSpeaker(p);
        out.push(
            <p key={i} className="mb-[1.2em] mt-0 leading-[1.85]" style={{ fontSize: size }}>
                {speaker && (
                    <span className={`${cond} mr-2.5 text-[14px] font-bold uppercase leading-none tracking-[1.5px] text-(--orange)`}>{speaker}</span>
                )}
                <span dangerouslySetInnerHTML={html(rest)} />
            </p>
        );
        i++;
    }
    return <>{out}</>;
}