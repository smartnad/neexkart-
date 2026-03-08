import { Code, Layout, Rocket, BrainCircuit, Zap } from "lucide-react";


export const services = [
    {
        icon: Code, // Using component reference to avoid serialization issues if any
        title: "Web App Development",
        desc: "Full-stack scalable applications using Next.js & Firebase. We build robust systems."
    },
    {
        icon: Layout,
        title: "UI/UX & Product Design",
        desc: "User-centric interfaces that convert. We turn complex flows into simple, beautiful designs."
    },
    {
        icon: Rocket,
        title: "Startup MVP Development",
        desc: "From idea to launch in weeks. Speed without technical debt to validate your market."
    },
    {
        icon: BrainCircuit,
        title: "SaaS & AI Solutions",
        desc: "Integrating AI models and SaaS logic. Subscription models, auth, and AI features."
    },
    {
        icon: Zap,
        title: "Performance & SEO",
        desc: "Optimizing for Core Web Vitals to ensure your app ranks high and loads instantly."
    },
];

export const projects = [
    {
        title: "Srenikutha Education",
        desc: "A comprehensive education platform providing interactive learning.",
        link: "https://srenikutha.com",
        tags: ["Education", "Platform", "Learning"],
        image: "/projects/srenikutha.jpg"
    },
    {
        title: "GyanDrishti",
        desc: "A rich knowledge portal for students and professionals.",
        link: "https://gyandrishti.in",
        tags: ["Knowledge", "Portal"],
        image: "/projects/gyandrishti.jpg"
    },
    {
        title: "The Luxury Outfit",
        desc: "Premium e-commerce experience for high-end fashion.",
        link: "https://theluxuryoutfit.com",
        tags: ["E-commerce", "Fashion", "Premium"],
        image: "/projects/luxuryoutfit.jpg"
    },
    {
        title: "Zazabori Homestay",
        desc: "Hospitality booking engine with calendar management.",
        link: "https://zazaborihomestay.in",
        tags: ["Hospitality", "Booking", "Travel"],
        image: "/projects/zazabori.jpg"
    },
    {
        title: "Heartnest",
        desc: "Community platform uniting members for NGO initiatives.",
        link: "https://heartnest.org.in",
        tags: ["NGO", "Community"],
        image: "/projects/heartnest.jpg"
    },
    {
        title: "Sathi Coop",
        desc: "Complete cooperative management and financial software.",
        link: "https://sathicoop.com",
        tags: ["Cooperative", "Management", "Finance"],
        image: "/projects/sathicoop.jpg"
    },
    {
        title: "Safa Milk",
        desc: "Dairy business supply-chain portal and operations tracker.",
        link: "https://safamilk.com",
        tags: ["Dairy", "Business", "Supply Chain"],
        image: "/projects/safamilk.jpg"
    }
];
