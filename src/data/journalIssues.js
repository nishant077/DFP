// Registry of every volume / issue of the journal (order = order of the issue shelf).
// To add content to an issue later, create a data file shaped like vol1Issue1.js
// (e.g. data/vol1Issue2.js exporting `vol1Issue2`), import it here and set `published: true`.
// Piece ids must be unique across ALL issues (they are used in the URL).
import { currentIssues as vol2Issue1 } from "./currentIssues";
import { vol1Issue1 } from "./vol1Issue1";
import { vol1Issue2 } from "./vol1Issue2";

const PUBLISHER = "Democratic Futures Project";

export const journalIssues = [

     {
        id: "vol-2-issue-1",
        volume: "Vol 2", issue: "Issue 1", volNo: 2, issueNo: 1, year: "2025",
        published: true, current: true, guestEditor: "Katelyn Bremer", publisher: PUBLISHER, tone: "navy",
        blurb: "The current issue — martial law, economic sovereignty, authoritarianism, digital rights, and education.",
        bioFromIntro: true, // shows "About the Guest Editor" from the Introduction's last paragraphs
        pieces: vol2Issue1,
    },
    {
        id: "vol-1-issue-2",
        volume: "Vol 1", issue: "Issue 2", volNo: 1, issueNo: 2, year: "",
        published: true, guestEditor: "", publisher: PUBLISHER, tone: "orange",
        blurb: "Essays, interviews, book reviews and policy papers on refugee and displaced communities.",
        pieces: vol1Issue2,
    },
    {
        id: "vol-1-issue-1",
        volume: "Vol 1", issue: "Issue 1", volNo: 1, issueNo: 1, year: "",
        published: true, guestEditor: "", publisher: PUBLISHER, tone: "ink",
        blurb: "Special Issue: Initiating Transformation.",
        aboutTitle: "Special Issue: Initiating Transformation",
        // `about` is the issue description shown above the contents. Each string is one block.
        // To add an image, add its own item:  "![Caption shown under the image](/images/vol1-issue1/cover.jpg)"
        // (put the file in public/images/vol1-issue1/). Lists ("- item") and quotes ("> text") work too.
        about: [
            "For its inaugural issue, *Transformations* intends to focus on those initial moments in which a process towards peace, reconciliation, and community-building is established. What are the first steps that advocates, educators, or organizations need to take to begin rebuilding trust in a community wrecked by violence? What is the process by which individuals find community and a path forward? What are the cultural, social, or communal frameworks which must be in place for such work to succeed? Indeed, how is success determined? And, importantly, what can those undertaking such efforts learn from previous attempts at such work? How can the past be both a lesson and a warning in this current moment? With this issue, the, we hope to create a platform for the advocate to speak with the academic, for the policy makers to engage with the civil disobedience organizer, and for local practitioners to share their insights with a global audience. We hope to create an opening which can lead to sustained dialogue about how to create an ever-expanding universe of those living in peace, cultivating inclusive communities, and building a future that speaks to such values.",
            "*Transformations* works from the premise that everyone has an important world view, that everyone possesses valuable insights and strategies on the most pressing global issues. As such, the journal intends to amplify the too often unheard voices of local change makers who are using non-violent strategies to reinvent public spheres, marked by conflict, into peaceful civic spaces premised on tolerance and inclusion. To this end, the journal will feature the insights of advocates, peacemakers, organizational leaders, and community members who will discuss the implications of their public work. Beyond supporting the work of these communities, these insights will also be used to expand academic scholarship which, by too often dismissing the pragmatic work of change, fails to recognize how central concepts such as peace, human rights, and community are being reinvented locally to meet the challenges of the 21<sup>st</sup> century.",
        ],
        pieces: vol1Issue1,
    },
];

export const defaultIssueId = (journalIssues.find((v) => v.current) || journalIssues[0]).id;
export const issueLabel = (v) => `${v.volume} · ${v.issue}`;

// Finds a piece by its URL id, in whichever issue it belongs to.
export function findPiece(pieceId) {
    for (const vol of journalIssues) {
        const index = vol.pieces.findIndex((p) => p.id === pieceId);
        if (index >= 0) return { piece: vol.pieces[index], index, vol };
    }
    return null;
}