export const navLinks = [
    { name: 'Projects', href: '#work' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
];

export const projects = [
    {
        title: 'RouteProof',
        subtitle: 'LLM routing and evaluation gateway',
        url: 'https://github.com/Sumanthreddy4620/RouteProof',
        linkLabel: 'View RouteProof on GitHub',
        description: 'Hybrid routing matched the always-strong model policy on the same 36 agent tasks while using a lower-cost model where possible.',
        benchmark: {
            passed: '36/36',
            savings: '44.3%',
        },
        highlights: [
            { title: 'Model routing', text: 'Used rules and a lightweight classifier to choose a model tier in FastAPI.' },
            { title: 'Reliability', text: 'Added retries, fallback, and caching, with SQLite logs for routing and provider costs.' },
            { title: 'Evaluation', text: 'Scored answers, tool calls, and step limits. Ran tests and a demo benchmark in GitHub Actions.' },
        ],
        tags: ['Python', 'FastAPI', 'SQLite', 'Docker', 'GitHub Actions'],
        image: '/assets/routeproof-benchmark.svg',
        imageAlt: 'Chart comparing task pass rates and estimated inference costs for cheap, strong, and hybrid routing policies.',
        imageLinkLabel: 'Open the RouteProof benchmark chart at full size',
        imageWidth: 920,
        imageHeight: 440,
        caption: 'Three routing policies compared on the same 36-task benchmark.',
    },
    {
        title: 'Plantio',
        subtitle: 'AI-powered plant care',
        url: 'https://plantio-plants.vercel.app',
        linkLabel: 'Open the Plantio app',
        description: 'Built a plant care app that answers questions from leaf photos and helps users keep a growth journal and watering schedule.',
        highlights: [
            { title: 'Image-based assistance', text: 'Integrated Gemini Vision for questions about leaf photos and plant care.' },
            { title: 'Browser-side compression', text: 'Compressed growth journal photos to under 30 KB before syncing to Supabase.' },
        ],
        tags: ['React', 'Node.js', 'Gemini Vision', 'Supabase', 'Canvas API'],
        image: '/assets/plantio.png',
        imageAlt: 'Screenshot of the Plantio web app.',
        imageLinkLabel: 'Open the Plantio screenshot at full size',
        imageWidth: 1024,
        imageHeight: 526,
        caption: 'Plantio web app.',
    },
    {
        title: 'Personal Portfolio',
        subtitle: 'Developer site with a portfolio assistant',
        url: 'https://github.com/Sumanthreddy4620/portfolio',
        linkLabel: 'View the portfolio on GitHub',
        description: 'Built this site and its assistant so visitors can explore project details and ask about my technical background.',
        highlights: [
            { title: 'Grounded responses', text: 'Passes the current project and profile content directly to a Groq model in one request.' },
        ],
        tags: ['React', 'Vite', 'Groq', 'Vercel'],
    },
];
