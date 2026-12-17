// Route paths match App.jsx
export const contentsPath = "/transformations";
export const issuePath = (id) => `/transformations/issues/${id}`;
export const specialIds = ["special-introduction", "special-edition"];

// Optional: put a real cover photo in /public and set it here, e.g. "/images/transformations-2025.jpg".
// While it is null, the illustrated book cover is shown.
export const coverImage = null;

// Kind of piece, taken from the Guest Editor's Introduction
export const pieceType = {
    introduction: "Introduction",
    yoo: "Article",
    khan: "Interview",
    meade: "Book Review",
    profit: "Interview",
    "voice-of-democracy": "Podcast",
    "special-introduction": "Special Introduction",
    "special-edition": "Essay",
};
// type of a piece: known ids first, then an optional `type` field on new data
export const typeOf = (i) => pieceType[i.id] || i.type || "Article";
export const isSpecial = (i) => specialIds.includes(i.id) || !!i.special;

// remember which issue the reader was looking at (so "Back" returns to it)
const KEY = "dfp-journal-issue";
export const rememberIssue = (id) => { try { sessionStorage.setItem(KEY, id); } catch {} };
export const recallIssue = () => { try { return sessionStorage.getItem(KEY); } catch { return null; } };

export const filterTypes = ["Article", "Interview", "Book Review", "Podcast", "Essay"];

export const plainText = (s = "") =>
    s.replace(/\*+/g, "").replace(/<\/?sup>/g, "").replace(/\[\^\d+\]/g, "").replace(/\s+/g, " ").trim();

// short abstract for the contents list
export function excerpt(issue, max = 250) {
    if (issue.empty) return "";
    let t = issue.subtitle;
    if (!t) {
        const ab = issue.sections.find((s) => /abstract/i.test(s.heading || ""));
        const all = (ab ? [ab] : issue.sections).flatMap((s) => s.body);
        // first real paragraph: skip epigraphs, quotes, lists, images and speaker labels
        t = all.find((b) => b.length >= 120 && !/^(\*|>|-|!\[|\d+\. )/.test(b)) || all[0] || "";
        t = t.replace(/^\*\*[^*]+\*\*:?\s*/, "");
        t = t.replace(/^>\s*/, "").replace(/\n/g, " / "); // poems / verse: show lines separated by slashes
    }
    t = plainText(t);
    return t.length > max ? t.slice(0, max).replace(/\s+\S*$/, "") + "…" : t;
}

export function readingMinutes(issue) {
    const words = issue.sections.reduce((n, s) => n + s.body.reduce((m, p) => m + p.split(/\s+/).length, 0), 0);
    return words ? Math.max(1, Math.round(words / 230)) : 0;
}

export function citation(issue, vol) {
    if (issue.empty) return "";
    const where = vol ? `${vol.volume}, ${vol.issue}, ` : "";
    const who = issue.role ? `${issue.role} ${issue.author}` : issue.author;
    const year = issue.year || vol?.year;
    return `${who ? who + ". " : ""}${year ? year + ". " : ""}“${issue.title}.” Transformations Journal, ${where}Democratic Futures Project, University of Virginia.`;
}

export const haystack = (i) =>
    [i.title, i.author, i.tag, (i.keywords || []).join(" "), typeOf(i), excerpt(i, 400)].join(" ").toLowerCase();