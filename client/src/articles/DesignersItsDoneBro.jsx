import { Link } from 'react-router-dom';

const DesignersItsDoneBro = () => (
    <>
        <p className="lead-paragraph">Let me start with a confession. The best line in this essay isn't mine.</p>
        <p>I read it this week in Dharmesh Shah's newsletter, simple.ai. Dharmesh co-founded HubSpot, so when he talks about software, I take notes. (When I talk about software, my junior takes a nap.) His essay is called <a href="https://simple.ai/p/why-mcp-is-the-new-http-and-what-it-means-for-you" target="_blank" rel="noopener noreferrer">"Why MCP Is The New HTTP"</a>, and one line stuck with me: "MCP is the new HTTP."</p>
        <p>In my defence, I had a version of this thought around this time last year. I remember explaining to a junior that soon, apps and AI models would talk to each other directly, and interfaces would be in serious trouble. He nodded the way you nod at an uncle complaining about bad catering at a wedding. Yes, he was bored of me.</p>
        <p>Dharmesh just said it better. So credit where it's due. Now let me borrow it properly.</p>

        <h2 id="the-app-is-not-where-the-value-is">The App Is Not Where the Value Is</h2>
        <p>Think about Swiggy. What are you actually paying for when you order?</p>
        <p>Not the orange buttons. Not the smooth scroll. You're paying for thousands of restaurants, a fleet of delivery partners, and a system that gets hot biryani to your door in thirty minutes. The app is just the counter where you place the order. The kitchen is everything else.</p>
        <p>Dharmesh uses Uber Eats as his example, and his test is simple. If the interface disappeared tomorrow and something else replaced it, how much value would go with it? For a delivery app, very little. The restaurants, riders and logistics would still be there. You'd just order differently.</p>
        <p>Sorry, designers. I'm not saying your work doesn't matter. A good interface makes value easier to reach. But for most products, the interface was never where most of the value lived. The value sat in the network, the data and everything happening behind the screen. So no, it's not done, bro. But the job is changing: you're not just designing screens anymore, you're designing what happens when there isn't one.</p>
        <p>Here's why this matters now. AI assistants are becoming a new front door. Dharmesh calls them "the new browser." When software moved from CDs to browsers, the browser didn't eat the software industry; it made software easier to reach. The same thing is happening again, with one twist: these new browsers can reason and act. They don't just show you a page. They can call a product and get something done.</p>
        <p>The plumbing for this is MCP, the Model Context Protocol: a standard way for AI assistants to plug into apps and tools. Hence his line: "MCP is the new HTTP." Just as every business once needed a website, every product will need to be callable by an AI assistant.</p>
        <p>Which means, in a few years, you might never open half the apps you use. Your assistant will.</p>

        <h2 id="seo-is-moving-out">SEO is Moving Out</h2>
        <p>This reminded me of a second thing I'd explained to the same junior. (I salute his patience.)</p>
        <p>My claim was that SEO would die and something I called "AIEO" would take over. Researchers got there first and gave it a better name. A 2023 paper from Princeton and other institutions called it <a href="https://arxiv.org/abs/2311.09735" target="_blank" rel="noopener noreferrer">Generative Engine Optimization, or GEO</a>. They found that changing how content is written, such as adding citations, quotes and statistics, could boost its visibility in AI-generated answers by up to 40%. (Up to. Not guaranteed. Calm down, marketing team.)</p>
        <p>So is SEO dead? Not yet. But the clicks are leaking. A <a href="https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/" target="_blank" rel="noopener noreferrer">2025 Pew Research study</a> tracked the browsing of 900 US adults. When Google showed an AI summary, people clicked a regular result in 8% of visits. Without one, it was 15%. That's nearly half the clicks gone. And links inside the AI summary got clicked just 1% of the time.</p>
        <p>So the fight is shifting from "rank on page one" to "be the brand the AI mentions." When your cousin asks ChatGPT for the best running shoes under ₹5,000, whichever brands appear in that answer just won. Everyone else wasn't even in the room.</p>
        <p>That will change marketing.</p>
        <p>And our habits have already changed. Most of my friends ask ChatGPT before they Google. The smarter ones use Claude. (I'm not biased. I just have taste.)</p>

        <h2 id="run-experiments">Run Experiments</h2>
        <p>Here's my actual point.</p>
        <p>You don't need to keep up with every day's AI news. Nobody can. There's a new model, a new agent and a new "this changes everything" thread every Tuesday. Try to read it all and you'll either burn out or become the person posting "AI won't replace you, someone using AI will" every morning on LinkedIn.</p>
        <p>But if you're anywhere near tech, technical role or not, you do need to keep experimenting. The pace is real. <a href="https://arxiv.org/abs/2503.14499" target="_blank" rel="noopener noreferrer">METR</a>, an AI research nonprofit, measured how long a task AI agents can complete, judged by how long it takes a skilled human. That length has roughly doubled every seven months for about six years. A curve like that looks gentle right up until it doesn't.</p>
        <p>Reading about that curve won't prepare you for it. Using the tools will.</p>
        <p>So here's my own experiment.</p>
        <p>I'm on a cut right now, which means I track calories and every gram of protein like it's a stock price. For weeks my routine looked like this: eat something, Google its macros, squint at three websites that disagree with each other, pick the most believable number, then open the tracker I built for myself and log it by hand. Every. Single. Meal.</p>
        <p>Dal and roti? Search, log. Whey shake? Search, log. That one samosa I'm not proud of? Search, cry, log.</p>
        <p>So I built an MCP server for my tracker. Now I just tell Claude what I ate. "Two rotis, a bowl of dal, 150 grams of chicken." Claude finds the macros and logs them into my tracker on its own.</p>
        <p>Now the more interesting part. I didn't spend a weekend on this. I described what I wanted to Claude, went to make myself a cup of tea, and by the time I came back, the MCP server was built.</p>
        <p>I'm not proud of that either. Somewhere, a version of me who spent months learning full-stack development is quietly sipping his own tea in silence.</p>
        <p>But think about what that means. The cost of trying something has collapsed to roughly one cup of chai. A year ago, an experiment like this was a weekend project I'd have postponed forever. Today, it's a tea break. If an experiment costs less than your tea, "I don't have time" stops being a reason. It becomes an excuse.</p>
        <p>And here's the funnier part. I built that tracker. I designed its screens. Now I barely open it. Claude talks to it directly, and I talk to Claude.</p>
        <p>That's Dharmesh's whole argument, playing out in my kitchen. The value was never my tracker's interface. It was the data and the logging behind it. Once the tracker became callable by an AI assistant, the screen became optional. Sorry, past me. You were the designer I was apologising to.</p>

        <h2 id="back-to-my-bored-junior">Back to My Bored Junior</h2>
        <p>I still think about that junior, nodding politely while I rambled about disappearing interfaces.</p>
        <p>A year later, a HubSpot co-founder wrote the same idea, better. So technically I was right. Unfortunately, being right a year early pays exactly ₹0. (<Link to="/article/ideas-are-easy">I wrote a whole essay on this.</Link> Ideas are easy. Execution is everything.)</p>
        <p>Back then, I had the idea and built nothing. This year, I built something during a tea break. That's the whole difference between being early and being useful.</p>
        <p>So pick one boring thing you do every day. Hand it to your AI during your next tea break. It might break. That's the point.</p>
        <p>And the next time someone corners you to explain the future, listen. They might be boring. They might also be a year early.</p>

        <h2 id="sources">Sources</h2>
        <ul className="article-sources">
            <li><a href="https://simple.ai/p/why-mcp-is-the-new-http-and-what-it-means-for-you" target="_blank" rel="noopener noreferrer">Dharmesh Shah, "Why MCP Is The New HTTP" (simple.ai)</a></li>
            <li><a href="https://arxiv.org/abs/2311.09735" target="_blank" rel="noopener noreferrer">Aggarwal et al., "GEO: Generative Engine Optimization" (arXiv 2311.09735)</a></li>
            <li><a href="https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/" target="_blank" rel="noopener noreferrer">Pew Research Center, "Google users are less likely to click on links when an AI summary appears" (July 2025)</a></li>
            <li><a href="https://arxiv.org/abs/2503.14499" target="_blank" rel="noopener noreferrer">METR, "Measuring AI Ability to Complete Long Tasks" (arXiv 2503.14499)</a></li>
        </ul>
    </>
);

export default DesignersItsDoneBro;
