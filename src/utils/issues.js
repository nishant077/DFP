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
export const filterTypes = ["Article", "Interview", "Book Review", "Podcast", "Essay"];

export const plainText = (s = "") =>
    s.replace(/\*+/g, "").replace(/<\/?sup>/g, "").replace(/\[\^\d+\]/g, "").replace(/\s+/g, " ").trim();

// short abstract for the contents list
export function excerpt(issue, max = 250) {
    if (issue.empty) return "";
    let t = issue.subtitle;
    if (!t) {
        const ab = issue.sections.find((s) => /abstract/i.test(s.heading || ""));
        t = (ab || issue.sections[0])?.body[0] || "";
    }
    t = plainText(t);
    return t.length > max ? t.slice(0, max).replace(/\s+\S*$/, "") + "…" : t;
}

export function readingMinutes(issue) {
    const words = issue.sections.reduce((n, s) => n + s.body.reduce((m, p) => m + p.split(/\s+/).length, 0), 0);
    return words ? Math.max(1, Math.round(words / 230)) : 0;
}

export function citation(issue) {
    if (issue.empty) return "";
    return `${issue.author}. ${issue.year}. “${issue.title}.” Transformations Journal, Democratic Futures Project, University of Virginia.`;
}

export const haystack = (i) =>
    [i.title, i.author, i.tag, pieceType[i.id], excerpt(i, 400)].join(" ").toLowerCase();