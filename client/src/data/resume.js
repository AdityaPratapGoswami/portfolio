// Web version of the resume. Text matches Resume_Aditya.pdf; **x** marks the bold parts.
// Personal details (phone, DOB, gender, roll number) are deliberately left out.

export const RESUME_PDF = '/assets/docs/Aditya_Pratap_Goswami_Resume.pdf';

export const profile = {
    name: 'Aditya Pratap Goswami',
    degree: 'B.Tech, Aerospace Engineering',
    school: 'Indian Institute of Technology Bombay',
    year: '2026',
    email: 'adityapratapgoswami07@gmail.com',
    website: 'apgoswami.in',
};

// Headline numbers shown at the top of the page
export const highlights = [
    { value: '30% → 52%', label: 'Trial to ride pack conversion', source: 'Cityflo' },
    { value: '₹13.4L', label: 'Monthly revenue from Bridge Pack', source: 'Cityflo' },
    { value: '40h → 1h', label: 'Project setup time with “Roots”', source: 'Eshway' },
    { value: '200+', label: 'Cadets led as Sports & Adventure Secretary', source: 'NCC IIT Bombay' },
];

export const sections = [
    {
        id: 'experience',
        title: 'Professional Experience',
        entries: [
            {
                org: 'Cityflo',
                role: 'Product Management Intern',
                dates: 'Jan 2026 – Jul 2026',
                groups: [
                    {
                        label: 'Bridge Pack',
                        bullets: [
                            'Launched Bridge Pack as intermediate offering to **increase retention** of trial users to full ridepack',
                            'Lifted trial to ride pack conversion **from 30% to 52%**, **15.6% RPU lift** translating to **₹13.4L/month**',
                        ],
                    },
                    {
                        label: 'Freecash',
                        bullets: [
                            'Repackaged first-ride promo discount as wallet cash to **improve perceived value** & create urgency',
                            'Drove **3.5% RPU lift** in new users & **2.1% lift in 10th-ride conversion** translating to **₹8.5L/month**',
                        ],
                    },
                ],
                bullets: [
                    'Reactivated churned users with a **10% lift in reactivation rate** & **8% RPU lift** by targetted campaigns to lapsed users',
                    'Lifted Ride 2 conversion by **18%** & **RPU by 8.7%** on price-sensitive routes by diagnosing the price jump as the barrier',
                ],
            },
            {
                org: 'Eshway',
                role: 'Product Management Intern',
                dates: 'Jun 2024 – Sep 2024',
                note: 'Received LoR',
                award: 'Secured the **first runner-up** position in the EO **Global Student Entrepreneur Awards** (GSEA) held in Goa',
                groups: [
                    {
                        label: 'Approach',
                        bullets: [
                            'Developed **proprietary “Roots” methodology** integrating Balanced Scorecard, OKRs, RAPID, AI',
                            'Compiled investor deck to secure **$1M funding**, defined **8 KPIs** setting product **pricing strategy**',
                        ],
                    },
                    {
                        label: 'Impact',
                        bullets: [
                            'Reduced project setup time from **40 to 1 hour** by developing **proprietary “Roots” methodology**',
                            'Generated **₹3.16M** revenue from improved client **retention**, efficiency, and **acquisition** strategy',
                        ],
                    },
                ],
            },
            {
                org: 'Paathshala',
                role: 'Full Stack Web Developer Intern',
                dates: 'Jul 2023 – Sep 2023',
                bullets: [
                    'Improved page load speed by **25%**, developing & deploying responsive web applications with **MERN Stack**',
                    'Reduced API response times by **20%**, designing **RESTful APIs** & integrating **MySQL** and **MongoDB** databases',
                    'Strengthened app security for **1.5k+ users** with authentication & authorization using **JWT** & **OAuth protocols**',
                    'Drove release cycles up by **30%** via **CI/CD automation** with GitHub Actions & Docker, ensuring continuous integration',
                ],
            },
            {
                org: 'NoQs Digital',
                role: 'Data Analyst Intern',
                dates: 'Jun 2023 – Jul 2023',
                note: 'Received LoR',
                award: 'Honored with “**Best Intern Award**” by the **CEO** of company for delivering measurable process improvements',
                bullets: [
                    'Analyzed **100+** investment records with automated **Excel** & **Power BI** dashboards, improving reporting accuracy',
                    'Increased operational efficiency by **30%** designing interactive dashboards for finance & task tracking',
                    'Reduced manual administrative work by **40%** by implementing **AI tools** to automate emailing & messaging',
                ],
            },
        ],
    },
    {
        id: 'projects',
        title: 'Key Projects',
        entries: [
            {
                org: 'Google Search – Case',
                role: 'Product Management Bootcamp – MBA Trek',
                bullets: [
                    'Increased **user browsing safety** by implementing safe search filters and integrating **malware detection**',
                    '**Enhanced user browsing experience** by proposing an ad-limiting framework that reduced intrusive ads',
                    'Recommended targeted **ad placement strategies** to balance user experience & optimized revenue generation',
                ],
            },
            {
                org: 'Big Data Stock Market Analysis',
                role: 'Self Project',
                bullets: [
                    'Processed **10 yrs** of IBM stock data by using **MapReduce algorithms** for large-scale data cleaning and trend forecasting',
                    'Achieved **20x faster** processing through an **ETL pipeline** with HDFS & MapReduce for efficient parallel execution',
                    'Enabled **5x faster** time-series financial queries by designing a **Hive data warehouse** with optimized schemas',
                ],
            },
        ],
    },
    {
        id: 'leadership',
        title: 'Leadership & Organizational Roles',
        entries: [
            {
                org: 'Sports & Adventure Secretary',
                role: 'NCC IIT Bombay',
                dates: 'Jun 2022 – Jun 2023',
                award: 'Honoured with **highest arm rank CSM** for exceptional performance & completing NCC **B** certificate under **MoD**',
                groups: [
                    {
                        label: 'Management',
                        bullets: [
                            'As part of a **21-member council**, ensured efficient operations and long-term strategic planning',
                            'Accountable & responsible for overall development & discipline of **200+** Cadets under NCC',
                        ],
                    },
                    {
                        label: 'Leadership',
                        bullets: [
                            'Led **Ideation** & **Execution** of Sports Championship & Battle of Companies for **200+ cadets**',
                            'Managing a **cross-functional team** of developers & designers via **agile**-based milestones',
                        ],
                    },
                ],
            },
            {
                org: 'Sports Representative',
                role: 'NCC IIT Bombay',
                dates: 'Feb 2022 – Jun 2022',
                award: 'Awarded with the **highest Arm Rank LCPL** a cadet can achieve in the ranks of NCC in first year of NCC IIT Bombay',
                bullets: [
                    'One among **3** selected from out of **200+ cadets** through rigorous assignments, fitness tests, and interview',
                    'Led Alpha company of **70+ Cadets** to **Victory** in the Sports General Championship initiated by NCC IITB',
                    'Responsible for the **training** and **discipline** of **70+ Cadets** of Alpha company & Training GC under NCC',
                ],
            },
        ],
    },
    {
        id: 'certifications',
        title: 'Key Certifications',
        entries: [
            {
                org: 'Product-Aha!',
                bullets: ['Product Management Professional Cert: **Product Management**, **Product Strategy,** and **Road Mapping**'],
            },
            {
                org: 'Product School',
                bullets: ['Product Strategy Cert: Proficiency in frameworks such as **Market Analysis, product vision, Goals, OKRs**'],
            },
            {
                org: 'Power BI-LinkedIn',
                bullets: ['Power BI Essential Training Cert: **Data Analysis, Business Intelligence, Dashboard, Data Visualizations**'],
            },
        ],
    },
    {
        id: 'skills',
        title: 'Skills & Extracurriculars',
        entries: [
            {
                org: 'Skills',
                bullets: ['**Tools:** Figma, Excel, Power BI, Tableau AutoCAD, Adobe Premiere Pro, | **Language:** C++, Python, SQL'],
            },
            {
                org: 'Accolades',
                bullets: [
                    'Achieved **Rank of 1509** Internationally in the prestigious **International English Olympiad**, SOF (2018)',
                    'Achieved **Rank of 1299** Internationally in the prestigious **International Science Olympiad**, SOF (2018)',
                ],
            },
            {
                org: 'Sports',
                bullets: [
                    '**Ranked 7** in Rajasthan, participated **national** badminton tournaments & secured **1st position** at district level',
                    'Secured **First Runner up** in Institute Badminton Open held by Institute Sports Council at IIT Bombay',
                ],
            },
            {
                org: 'Cultural',
                bullets: [
                    '**Directed** and **wrote** the movie from Alpha Company and secured **First Position** in the Film Making GC',
                    'Represented Alpha Company and **stood Second Runner up** in the Debate GC under NCC IIT Bombay',
                ],
            },
            {
                org: 'Social',
                bullets: [
                    'Guided high school students from JNV Satara for JEE preparation as part of **Career counselling Camp**',
                    'Successfully ideated and executed **Powai Lake Clean-up Campaign** as a secretary at NCC IIT Bombay',
                ],
            },
        ],
    },
];
