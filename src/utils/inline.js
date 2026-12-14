// Turns the light inline markup used in currentIssues.js into safe HTML.
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function inline(src = "") {
    let s = esc(src);
    s = s.replace(/&lt;sup&gt;\s*(.*?)\s*&lt;\/sup&gt;/g, "<sup>$1</sup>");
    s = s.replace(/\[\^(\d+)\]/g, '<sup><button type="button" class="fnref cursor-pointer border-0 bg-transparent px-px font-[family-name:Barlow_Condensed,sans-serif] text-[12px] font-bold leading-none text-(--orange)" data-fn="$1" aria-label="Footnote $1">$1</button></sup>');
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-(--orange) underline [overflow-wrap:anywhere]">$1</a>');
    s = s.replace(/(^|[\s(])(https?:\/\/[^\s<)]*[^\s<).,;])/g, '$1<a href="$2" target="_blank" rel="noopener noreferrer" class="text-(--orange) underline [overflow-wrap:anywhere]">$2</a>');
    s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
    return s;
}

// "**KHAN: **text" or "**Sofia**: text" -> speaker label + text
export function splitSpeaker(p) {
    const m = p.match(/^\*\*\s*([^*]{1,40}?)\s*(:)?\s*\*\*\s*(:)?\s*/);
    if (m && (m[2] || m[3])) return { speaker: m[1], rest: p.slice(m[0].length) };
    return { speaker: null, rest: p };
}