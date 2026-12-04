import cityCoordinates from './cityCoordinates';

export type Experience = {
    id: string;
    title: string;
    bullets: string[];
    urlLink: string;
    company: string;
    duration: string;
    themes: string[];
};

export type Project = {
    id: string;
    title: string;
    imageUrl: string;
    summary: string;
    githubUrl: string;
    year: string;
};

export type Paper = {
    id: string;
    title: string;
    summary: string;
    authors: string[];
    arxivUrl: string;
    year: string;
    tags: string[];
};

export const experiences: Experience[] = [
    {
        id: "drw",
        title: "Platform Engineer Intern",
        company: "DRW",
        duration: "June 2027 - August 2027",
        bullets: [
            "Summer 2027",
        ],
        urlLink: "https://www.drw.com/",
        themes: ["Platform Engineering"],
    },
    {
        id: "shopify",
        title: "Machine Learning Engineer Intern",
        company: "Shopify",
        duration: "January 2027 - April 2027",
        bullets: [
            "Winter 2027",
        ],
        urlLink: "https://www.shopify.com/",
        themes: ["Machine Learning"],
    },
    {
        id: "dow",
        title: "Data Engineer Intern",
        company: "Dow",
        duration: "Aug 2026 - Dec 2026",
        bullets: [
            "Consolidated 49 synthetic incidents into one digest, by grouping alerts and basing breaker thresholds on distinct affected assets",
            "Reduced manual schema mapping with reviewed name and semantic-embedding suggestions, sending no data on failures",
            "Analyzed 180 days of data covering 493 failed runs across 302 windows, identifying 4 bursts of 15+ failures from single jobs",
        ],
        urlLink: "https://www.dow.com/",
        themes: ["Data Engineering", "Databricks"],
    },
    {
        id: "astral",
        title: "Research Assistant",
        company: "ASTRAL Lab (Assured Trustworthy AI Research Lab) @ UIUC",
        duration: "Jan 2026 - Present",
        bullets: [
            "Building dual-objective CoT monitorability benchmarks for ASTRAL Lab, extending OpenAI’s published methodology",
            "Curating datasets and benchmark specifications for hidden-objective detection across 19 tasks and 7 models",
            "Designing follow-up experiments to isolate prompting techniques that reduce monitorability and characterize how evasion emerges"
        ],
        urlLink: "https://github.com/ASTRAL-Group",
        themes: ["LLM", "Chain of Thought", "Research"],
    },
    {
        id: "cube",
        title: "Chief Technology Officer",
        company: "CUBE Consulting",
        duration: "Sep 2024 - Present",
        bullets: [
            "Automating client acquisition with targeted outreach at 35-40+ emails weekly to source new consulting projects",
            "Building a Next.js internal platform for 60+ members, unifying the point system, case resources, and project archives",
            "Previously led 4+ consultants across cross-functional teams to design AI-enabled AWS workflows for client engagements"
        ],
        urlLink: "https://www.cubeconsulting.org/",
        themes: ["Strategy", "Leadership", "Analytics"],
    },
    {
        id: "oracle",
        title: "Software Engineer Intern",
        company: "Oracle",
        duration: "May 2026 - Aug 2026",
        bullets: [
            "Built OCI Data Science notebook audit logging to deliver user-attributed notebook access and version history to OCI Logging",
            "Instrumented and tested 20+ audit event types across ARM and x86 image builds, validating identical event coverage",
            "Added 105+ automated tests across 4 repositories and completed end-to-end integration validation to prepare for production"
        ],
        urlLink: "https://www.oracle.com/",
        themes: ["Model Building", "Software Engineering", "Cloud Infrastructure"],
    },
    {
        id: "ameren",
        title: "Data Science Intern",
        company: "Ameren",
        duration: "Nov 2024 - Aug 2025",
        bullets: [
            "Implemented load forecasting models at under 4% MAPE and $50K+ savings, tuned via Ray Tune for 1%+ accuracy",
            "Built a Jenkins CI/CD pipeline with Terraform to promote notebooks and models across 3 environments into production",
            "Added MLOps model and data drift monitoring with Databricks MLflow for the 3-model ensemble used in the final forecast"
        ],
        urlLink: "https://www.ameren.com/",
        themes: ["Forecasting", "ML", "Cloud"],
    },
];

export const projects: Project[] = [
    {
        id: "1",
        title: "Autonomous Driving",
        imageUrl: "/coming_soon.webp",
        summary: "A full autonomous driving perception pipeline built from scratch in PyTorch. Implements the core vision system that self-driving cars use to understand the world: object detection, instance segmentation, and more.",
        githubUrl: "https://github.com/manntalati/autonomous-driving",
        year: "Mar 2026 - Present",
    },
    {
        id: "2",
        title: "AI Recycling Assistant",
        imageUrl: "/recycling.webp",
        summary: "AI recycling assistant with custom CNN deployed on AWS SageMaker to classify waste materials with ≥ 70% accuracy.",
        githubUrl: "https://github.com/manntalati/ai_recycling_assistant",
        year: "Jun 2025 - Aug 2025",
    },
];

export const papers: Paper[] = [
    {
        id: "monitorbench",
        title: "MonitorBench: A Comprehensive Benchmark for Chain-of-Thought Monitorability in Large Language Models",
        summary: "Large language models (LLMs) can generate chains of thought (CoTs) that are not always causally responsible for their final outputs. When such a mismatch occurs, the CoT no longer faithfully reflects the actual reasons driving the model's behavior, leading to the reduced CoT monitorability problem. We propose MonitorBench, a systematic benchmark for evaluating CoT monitorability in LLMs — providing 1,514 test instances across 19 tasks spanning 7 categories, plus two stress-test settings to quantify the extent to which CoT monitorability can be degraded.",
        authors: ["Han Wang", "Yifan Sun", "Brian Ko", "Mann Talati", "Jiawen Gong", "Zimeng Li", "Naicheng Yu", "Xucheng Yu", "Wei Shen", "Vedant Jolly", "Huan Zhang"],
        arxivUrl: "https://arxiv.org/abs/2603.28590",
        year: "Mar 2026",
        tags: ["LLM", "Benchmark", "CoT"],
    },
];

export type Photo = {
    id: string;
    src: string;          // local path under /public (e.g. "/photography/tokyo/01.webp") OR a full URL
    date: string;         // ISO date "YYYY-MM-DD" — used to sort & group photos day-by-day
    caption?: string;
    alt?: string;
    width?: number;       // optional intrinsic size (lets the grid reserve space / avoid layout shift)
    height?: number;
};

export type City = {
    id: string;
    name: string;
    country?: string;
    coordinates?: [number, number]; // optional override; usually auto-resolved from `name` via cityCoords()
    blurb?: string;
    photos: Photo[];
};

/**
 * Travel photography, grouped by city.
 *
 * HOW TO ADD A PHOTO
 *   1. Drop the original image in `photos/<city-id>/` (any format), then run `npm run optimize:photos`
 *      (this also runs on `npm run dev` / `npm run build`). It writes a web-sized .webp to
 *      `public/photography/<city-id>/` — reference THAT path in `src`. A full external URL also works.
 *   2. Add a `{ id, src, date, caption }` line to that city's `photos` array:
 *        - id:      any unique string,         e.g. "chicago-2"
 *        - src:     "/photography/chicago/02.webp"   OR   "https://…"
 *        - date:    "YYYY-MM-DD"  ← drives day-by-day sorting/grouping (newest day shown first)
 *        - caption: optional — shown on hover and in the photo viewer (omit or "" for none)
 *      Listing order doesn't matter; photos are auto-sorted by `date`.
 *   3. New city? Add a City with a unique `id` and `name`. Its map pin is placed automatically by
 *      looking the `name` up in `cityCoordinates.ts` (e.g. "San Francisco" → its lng/lat). Only if a
 *      place isn't in that list, add `coordinates: [longitude, latitude]` to override.
 */
export const cities: City[] = [
    {
        id: "chicago",
        name: "Chicago",
        country: "United States",
        photos: [
            // Edit `date` (YYYY-MM-DD) and `caption` below; add more photos as new lines.
            { id: "chicago-1", src: "/photography/chicago/01.webp", date: "2026-02-04", caption: "Chicago Downtown" },
        ],
    },
    {
        id: "sf",
        name: "San Francisco",
        country: "United States",
        photos: [
            // Edit `date` (YYYY-MM-DD) and `caption` below; add more photos as new lines.
            { id: "sf-1", src: "/photography/sf/IMG_5682.webp", date: "2026-06-27", caption: "Ghirardelli Square" },
            { id: "sf-2", src: "/photography/sf/IMG_5664.webp", date: "2026-06-27", caption: "Alcatraz Island" },
            { id: "sf-3", src: "/photography/sf/IMG_5654.webp", date: "2026-06-27", caption: "Pier 39" },
            { id: "sf-4", src: "/photography/sf/IMG_6863.webp", date: "2026-07-23", caption: "South of Market" },
        ],
    },
    {
        id: "punta",
        name: "Punta Cana",
        country: "Dominican Republic",
        photos: [
            // Edit `date` (YYYY-MM-DD) and `caption` below; add more photos as new lines.
            { id: "punta-1", src: "/photography/punta/IMG_5603.webp", date: "2024-11-24", caption: "Beach" },
        ],
    },
    {
        id: "monterey",
        name: "Monterey",
        country: "United States",
        photos: [
            // Edit `date` (YYYY-MM-DD) and `caption` below; add more photos as new lines.
            { id: "monterey-1", src: "/photography/monterey/IMG_5713.webp", date: "2026-07-03", caption: "Fisherman's Wharf" },
        ],
    },
    {
        id: "carmel",
        name: "Carmel",
        country: "United States",
        photos: [
            // Edit `date` (YYYY-MM-DD) and `caption` below; add more photos as new lines.
            { id: "carmel-1", src: "/photography/carmel/IMG_5741.webp", date: "2026-07-04", caption: "Fisherman's Wharf" },
            { id: "carmel-2", src: "/photography/carmel/IMG_6139.webp", date: "2026-07-05", caption: "Garrapata State Park" },
            { id: "carmel-3", src: "/photography/carmel/IMG_6145.webp", date: "2026-07-05", caption: "Garrapata State Park" },
            { id: "carmel-4", src: "/photography/carmel/IMG_6149.webp", date: "2026-07-05", caption: "Garrapata State Park" },
        ],
    },
    {
        id: "bigsur",
        name: "Big Sur",
        country: "United States",
        photos: [
            // Edit `date` (YYYY-MM-DD) and `caption` below; add more photos as new lines.
            { id: "bigsur-1", src: "/photography/bigsur/IMG_6193.webp", date: "2026-07-04", caption: "Bixby Bridge" },
            { id: "bigsur-2", src: "/photography/bigsur/IMG_6197.webp", date: "2026-07-04", caption: "Bixby Bridge" },
            { id: "bigsur-3", src: "/photography/bigsur/IMG_6243.webp", date: "2026-07-04", caption: "Pfeiffer Beach" },
            { id: "bigsur-4", src: "/photography/bigsur/IMG_6282.webp", date: "2026-07-04", caption: "Pfeiffer Beach" },
            { id: "bigsur-5", src: "/photography/bigsur/image.webp", date: "2026-07-04", caption: "Pfeiffer Beach" },
        ],
    },
    {
        id: "seaside",
        name: "Seaside",
        country: "United States",
        photos: [
            // Edit `date` (YYYY-MM-DD) and `caption` below; add more photos as new lines.
            { id: "seaside-1", src: "/photography/seaside/IMG_6437.webp", date: "2026-07-05", caption: "Point Lobos" },
            { id: "seaside-2", src: "/photography/seaside/IMG_6562.webp", date: "2026-07-05", caption: "Point Lobos" },
            { id: "seaside-3", src: "/photography/seaside/IMG_6569.webp", date: "2026-07-05", caption: "Point Lobos" },
        ],
    },
    {
        id: "pacifica",
        name: "Pacifica",
        country: "United States",
        photos: [
            // Edit `date` (YYYY-MM-DD) and `caption` below; add more photos as new lines.
            { id: "pacifica-1", src: "/photography/pacifica/IMG_6680.webp", date: "2026-07-12", caption: "Montara State Beach"},
            { id: "pacifica-2", src: "/photography/pacifica/IMG_6778.webp", date: "2026-07-12", caption: "Pillar Point Bluff"},
        ],
    },
    {
        id: "champaign",
        name: "Champaign",
        country: "United States",
        photos: [
            // Edit `date` (YYYY-MM-DD) and `caption` below; add more photos as new lines.
            { id: "champaign-1", src: "/photography/champaign/IMG_5074.webp", date: "2026-09-07", caption: "Campustown Sunset" },
        ],
    },
    {
        id: "virden",
        name: "Virden",
        country: "United States",
        photos: [
            // Edit `date` (YYYY-MM-DD) and `caption` below; add more photos as new lines.
            { id: "virden-1", src: "/photography/virden/IMG_5508.webp", date: "2026-11-07", caption: "Retreat" },
        ],
    },
    {
        id: "egypt",
        name: "Black Desert",
        country: "Egypt",
        photos: [
            // Edit `date` (YYYY-MM-DD) and `caption` below; add more photos as new lines.
            { id: "egypt-1", src: "/photography/egypt/egypt.webp", date: "2026-01-04", caption: "Black Desert" },
        ],
    },
]

/**
 * Resolve a city's map position: the inline `coordinates` override if present, otherwise a lookup
 * by name in `cityCoordinates` (see cityCoordinates.ts). Returns null if the name isn't found —
 * in that case add it to cityCoordinates.ts or set `coordinates` inline on the city.
 */
export function cityCoords(city: City): [number, number] | null {
    if (city.coordinates) return city.coordinates;
    const key = city.name.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    return cityCoordinates[key] ?? null;
}
