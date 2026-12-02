/**
 * Roles Data
 *
 * Stores the information for DEMA's available executive positions.
 * Each role includes details such as its name, department,
 * application period, description, and URL slug.
 *
 * This data is shared by the Join page and individual role pages
 * to ensure consistent role information throughout the website.
 */

export const roles = [
    {
        slug: "marketing-associate",
        name: "Marketing Associate",
        department: "Marketing",
        period: "Fall–Winter",
        description: "Help create content and promote DEMA events.",
        details:
            "Work with the marketing team to develop creative campaigns, promote upcoming events, and build DEMA's online presence.",
        responsibilities: [
            "Create promotional content for events.",
            "Help manage social media platforms.",
            "Collaborate on marketing campaigns.",
            "Support DEMA's visual identity and branding.",
        ],
        skills: [
            "Creativity",
            "Communication",
            "Interest in social media and design",
        ],
    },
    {
        slug: "tech-associate",
        name: "Tech Associate",
        department: "Technology",
        period: "Fall–Winter",
        description: "Support the technical side of DEMA projects and events.",
        details:
            "Work with the technology team to support digital projects and explore technology-related initiatives.",
        responsibilities: [
            "Assist with technical projects.",
            "Support website improvements.",
            "Explore new digital tools.",
            "Collaborate with other departments.",
        ],
        skills: ["Problem-solving", "Curiosity", "Interest in technology"],
    },
    {
        slug: "events-associate",
        name: "Events Associate",
        department: "Events",
        period: "Fall–Winter",
        description: "Help organize workshops, networking events, and socials.",
        details:
            "Help bring DEMA events to life by supporting planning, coordination, and event-day activities.",
        responsibilities: [
            "Assist with event planning.",
            "Coordinate event logistics.",
            "Help organize workshops and socials.",
            "Support event-day operations.",
        ],
        skills: ["Organization", "Teamwork", "Communication"],
    },
    {
        slug: "finance-associate",
        name: "Finance Associate",
        department: "Finance",
        period: "Fall–Winter",
        description: "Help manage budgets and support financial planning.",
        details:
            "Work with the finance team to support budgeting, financial planning, and the management of DEMA resources.",
        responsibilities: [
            "Assist with budget tracking.",
            "Help organize financial records.",
            "Support funding initiatives.",
            "Collaborate on financial planning.",
        ],
        skills: ["Attention to detail", "Organization", "Analytical thinking"],
    },
];
