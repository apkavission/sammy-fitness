
export type FAQItem = {
    id: number;
    category: string;
    question: string;
    answer: string;
};

export const faqCategories = [
    "All Questions",
    "Personal Training",
    "Packages & Pricing",
    "Results & Progress",
    "Online Coaching",
];

export const faqData: FAQItem[] = [
    {
        id: 1,
        category: "Personal Training",
        question: "What is personal training?",
        answer:
            "Personal training is a coaching approach where your workouts and training guidance are designed around your individual fitness goals, current fitness level and preferences.",
    },
    {
        id: 2,
        category: "Personal Training",
        question: "Is personal training suitable for beginners?",
        answer:
            "Yes. Beginners can start with an approach suited to their current abilities. Training intensity and exercise selection can be adjusted as they become more comfortable.",
    },
    {
        id: 3,
        category: "Personal Training",
        question: "How often should I train each week?",
        answer:
            "Your ideal training frequency depends on your goals, experience, recovery and schedule. Discuss your availability and requirements before finalising a routine.",
    },
    {
        id: 4,
        category: "Personal Training",
        question: "Can I follow a customised workout plan?",
        answer:
            "Training plans can be structured around your individual goals, preferred training style, available equipment and fitness experience.",
    },
    {
        id: 5,
        category: "Packages & Pricing",
        question: "What training packages are available?",
        answer:
            "The website currently showcases Starter, Transformation and Premium packages. Contact us to discuss the package details and find an option that suits your requirements.",
    },
    {
        id: 6,
        category: "Packages & Pricing",
        question: "How can I choose the right package?",
        answer:
            "Consider your fitness goals, preferred training frequency, available time and the level of coaching you need. You can contact us to discuss the available options.",
    },
    {
        id: 7,
        category: "Packages & Pricing",
        question: "Can I upgrade my package later?",
        answer:
            "Package changes can be discussed based on the available options and applicable terms. Contact us before making a decision.",
    },
    {
        id: 8,
        category: "Packages & Pricing",
        question: "How do I purchase a training package?",
        answer:
            "Visit the Packages page to explore the available options, then use the enquiry form to express your interest. Payment and purchase functionality will be connected later.",
    },
    {
        id: 9,
        category: "Results & Progress",
        question: "How long does it take to see fitness results?",
        answer:
            "Progress varies from person to person. It depends on consistency, training, nutrition, recovery, starting fitness level and individual circumstances.",
    },
    {
        id: 10,
        category: "Results & Progress",
        question: "Will I need to follow a strict diet?",
        answer:
            "Your nutrition approach should be practical and suitable for your lifestyle and goals. For medical or specialised dietary requirements, seek guidance from a qualified professional.",
    },
    {
        id: 11,
        category: "Results & Progress",
        question: "How can I track my progress?",
        answer:
            "Progress can be reviewed using appropriate measures such as workout performance, strength development, fitness assessments and other goals relevant to your training.",
    },
    {
        id: 12,
        category: "Results & Progress",
        question: "Do I need previous gym experience?",
        answer:
            "No. Your training approach can be adapted to your current experience, whether you are completely new to fitness or already have a regular workout routine.",
    },
    {
        id: 13,
        category: "Online Coaching",
        question: "What is online fitness coaching?",
        answer:
            "Online coaching allows you to receive training guidance remotely. The exact coaching format, communication method and services can be discussed before starting.",
    },
    {
        id: 14,
        category: "Online Coaching",
        question: "Can I train from home?",
        answer:
            "Depending on your goals and available equipment, a home-based training approach may be possible. Discuss your setup before finalising your programme.",
    },
    {
        id: 15,
        category: "Online Coaching",
        question: "Do I need gym equipment for online coaching?",
        answer:
            "Not necessarily. The exercises and training approach can depend on the equipment you have access to, including basic home workout equipment.",
    },
    {
        id: 16,
        category: "Online Coaching",
        question: "How can I get started with online coaching?",
        answer:
            "Visit the Contact page and submit your requirements. You can discuss your fitness goals, available options and coaching requirements.",
    },
];
