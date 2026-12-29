import ArtOfBeingBoring from './ArtOfBeingBoring';
import DesignersItsDoneBro from './DesignersItsDoneBro';
import IdeasAreEasy from './IdeasAreEasy';
import AbsoluteFreedomIsMeaningless from './AbsoluteFreedomIsMeaningless';
import FightAboutTheDosa from './FightAboutTheDosa';
import EmotionalIntelligence from './EmotionalIntelligence';

// Newest first. The Blogs section and the /article/:slug route both read from this list.
const articles = [
    {
        slug: 'the-art-of-being-boring',
        title: 'The Art of Being Boring',
        date: 'Dec 29, 2026',
        readTime: '6 min read',
        excerpt: 'People call me boring, and I feel a little proud. Why a bored mind has better ideas, why some people prefer electric shocks to their own thoughts, and why I trust dal.',
        toc: [
            { id: 'not-a-creative-guy', label: 'Not a Creative Guy' },
            { id: 'boring-101', label: 'Boring 101' },
            { id: 'room-to-wander', label: 'Room to Wander' },
            { id: 'shock-therapy', label: 'Shock Therapy' },
            { id: 'in-dal-we-trust', label: 'In Dal We Trust' },
            { id: 'the-hidden-bill', label: 'The Hidden Bill' },
            { id: 'boring-not-dull', label: 'Boring, Not Dull' },
            { id: 'references', label: 'References' },
        ],
        Body: ArtOfBeingBoring,
    },
    {
        slug: 'designers-its-done-bro',
        title: "Designers, It's Done Bro (Not Really)",
        date: 'Dec 14, 2026',
        readTime: '6 min read',
        excerpt: 'MCP is the new HTTP. Why the app was never where the value lived, why the clicks are leaving search, and how I replaced my own app during a tea break.',
        toc: [
            { id: 'the-app-is-not-where-the-value-is', label: 'The App Is Not Where the Value Is' },
            { id: 'seo-is-moving-out', label: 'SEO is Moving Out' },
            { id: 'run-experiments', label: 'Run Experiments' },
            { id: 'back-to-my-bored-junior', label: 'Back to My Bored Junior' },
            { id: 'sources', label: 'Sources' },
        ],
        Body: DesignersItsDoneBro,
    },
    {
        slug: 'ideas-are-easy',
        title: 'Ideas Are Easy',
        date: 'Dec 9, 2026',
        readTime: '7 min read',
        excerpt: 'Webvan had the ten-minute grocery idea in 1999 and went bankrupt. Why ideas are free, why execution is mostly subtraction, and why it never stays won.',
        toc: [
            { id: 'ideas', label: 'Ideas' },
            { id: 'execution', label: 'Execution' },
            { id: 'the-part-nobody-tells-you', label: 'The Part Nobody Tells You' },
            { id: 'urgency-handle-with-care', label: 'Urgency (Handle With Care)' },
            { id: 'execution-doesnt-last', label: "Execution Doesn't Last" },
            { id: 'my-own-small-proof', label: 'My Own Small Proof' },
            { id: 'back-to-webvan', label: 'Back to Webvan' },
        ],
        Body: IdeasAreEasy,
    },
    {
        slug: 'absolute-freedom-is-meaningless',
        title: 'Absolute Freedom Is Meaningless',
        date: 'Dec 5, 2026',
        readTime: '6 min read',
        excerpt: 'A cut kite is the freest thing in the Sankranti sky, for about two seconds. Why the string is what keeps it up, and why discipline is the price of freedom.',
        toc: [
            { id: 'the-string', label: 'The String' },
            { id: 'freedom', label: 'Freedom' },
            { id: 'discipline-is-freedom', label: 'Discipline Is Freedom' },
            { id: 'chop-wood-carry-water', label: 'Chop Wood, Carry Water' },
            { id: 'back-to-the-roof', label: 'Back to the Roof' },
        ],
        Body: AbsoluteFreedomIsMeaningless,
    },
    {
        slug: 'the-fight-about-the-dosa',
        title: 'The Fight About the Dosa',
        date: 'Dec 2, 2026',
        readTime: '6 min read',
        excerpt: 'The worst fight I have seen between two people who love each other was about half a dosa. What it says about self love, discipline, and love.',
        toc: [
            { id: 'self-love', label: 'Self Love' },
            { id: 'discipline', label: 'Discipline' },
            { id: 'love', label: 'Love' },
        ],
        Body: FightAboutTheDosa,
    },
    {
        slug: 'emotional-intelligence',
        title: 'Emotional Intelligence',
        subtitle: 'The Human Advantage AI Can’t Automate',
        date: 'Nov 26, 2024',
        readTime: '5 min read',
        excerpt: 'In an AI-driven world, emotional intelligence is becoming the human edge at work. A conversational look at why EQ matters more than ever.',
        toc: [
            { id: 'what-is-eq', label: 'What Exactly Is EQ?' },
            { id: 'why-eq-matters', label: 'Why EQ Matters More Now' },
            { id: 'for-individuals', label: 'For Individuals' },
            { id: 'for-companies', label: 'For Companies and Leaders' },
            { id: 'conclusion', label: 'Conclusion' },
        ],
        Body: EmotionalIntelligence,
    },
];

export default articles;
