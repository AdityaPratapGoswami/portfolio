import FightAboutTheDosa from './FightAboutTheDosa';
import EmotionalIntelligence from './EmotionalIntelligence';

// Newest first. The Blogs section and the /article/:slug route both read from this list.
const articles = [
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
