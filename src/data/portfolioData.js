export const DEVELOPER_INFO = {
    name: "Arvind Kumar",
    role: "Web Developer | PHP | Laravel Developer",
    location: "Lakhimpur Kheri, Uttar Pradesh",
    currentLocation: "Lucknow, UP",
    phone: "+91 7570966417",
    whatsapp: "917570966417",
    email: "arvinddiwakar155@gmail.com",
    resumeUrl: "/Arvind kumar.pdf",
    rolesTyping: [
        "Web Developer",
        "PHP & Laravel Developer",
        "MySQL & CRUD Builder",
        "Responsive Front-End Developer"
    ],
    bio: "Motivated and enthusiastic Web Developer seeking an opportunity to start my career in a reputed organization where I can apply my skills in HTML, CSS, JavaScript, PHP, and MySQL. Eager to learn new technologies, strengthen my development skills, and contribute to the organization."
};

export const EXPERIENCE_DATA = [
    {
        id: "digicoder",
        role: "Web Development Trainee / PHP Developer Apprentice",
        company: "Digicoder Pvt. Ltd.",
        location: "Lucknow, Uttar Pradesh",
        duration: "6 Months (2026–2026)",
        type: "Apprenticeship Experience",
        responsibilities: [
            "Developed web pages using HTML, CSS, and JavaScript.",
            "Created PHP scripts to process forms and handle server-side operations.",
            "Created and managed MySQL databases and integrated them with PHP applications.",
            "Practiced CRUD operations (Create, Read, Update, Delete).",
            "Worked on registration, login, and dashboard functionality; performed basic testing and debugging."
        ]
    }
];

export const EDUCATION_DATA = [
    {
        qualification: "Diploma in Information Technology",
        institution: "Board of Technical Education, Uttar Pradesh",
        year: "2026",
        highlight: "Web Development, PHP, Laravel & MySQL Database Systems"
    },
    {
        qualification: "12th (Intermediate)",
        institution: "Dwarika Prasad Gayatri Inter College, Nighasan, Lakhimpur Kheri",
        year: "2024",
        highlight: "Senior Secondary Education"
    },
    {
        qualification: "10th (High School)",
        institution: "Dwarika Prasad Gayatri Inter College, Nighasan, Lakhimpur Kheri",
        year: "2022",
        highlight: "Secondary School Education"
    }
];

export const SKILLS_DATA = [
    {
        name: "HTML5 & CSS3",
        category: "Frontend",
        level: 95,
        desc: "Structured web pages, styling, layouts, Flexbox, and responsive design."
    },
    {
        name: "JavaScript",
        category: "Frontend",
        level: 88,
        desc: "Form validation, DOM manipulation, and interactive web pages."
    },
    {
        name: "PHP",
        category: "Backend",
        level: 92,
        desc: "Server-side programming, form handling, sessions, authentication, and CRUD operations."
    },
    {
        name: "Laravel (MVC)",
        category: "Backend",
        level: 90,
        desc: "MVC architecture, routing, controllers, models, migrations, middleware, Blade templates, validation, authentication, and CRUD operations."
    },
    {
        name: "MySQL",
        category: "Database",
        level: 91,
        desc: "Database and table creation, SQL queries, joins, and PHP/Laravel database connectivity."
    },
    {
        name: "VS Code, XAMPP & phpMyAdmin",
        category: "Tools",
        level: 93,
        desc: "Visual Studio Code, XAMPP, and phpMyAdmin for local development and database administration."
    },
    {
        name: "Composer & Git",
        category: "Tools",
        level: 87,
        desc: "Composer dependency management and Git version control workflows."
    }
];

export const ADDITIONAL_INFO = {
    softSkills: [
        "Quick Learner",
        "Problem-Solving",
        "Teamwork",
        "Time Management",
        "Willingness to Learn"
    ],
    languages: ["Hindi", "English"],
    currentLocation: "Lucknow, UP",
    permanentAddress: "Lakhimpur Kheri, Uttar Pradesh"
};

export const PROJECTS_DATA = [
    {
        id: "rockliz-crm",
        title: "Rockliz Solution CRM",
        category: "CRM & SaaS",
        tagline: "Customer Relationship Management Web App for client records & lead tracking.",
        description:
            "Built a structured CRM dashboard for managing client records, lead tracking, and workflow status updates with secure login authentication.",
        tech: ["PHP", "Laravel", "MySQL", "Bootstrap", "JavaScript", "HTML5/CSS3"],
        highlights: [
            "Structured CRM dashboard for managing client records and leads",
            "Real-time workflow status updates and activity tracking",
            "Role-based login authentication and secure CRUD operations",
            "Responsive layout deployed on Vercel"
        ],
        dbArchitecture: {
            tables: ["users", "leads", "clients", "follow_ups", "activity_logs"],
            features: "Role-Based Middleware • Eloquent HasMany Relations • CSRF & Session Guard"
        },
        gradient: "from-emerald-500/20 via-teal-500/10 to-cyan-500/20",
        accent: "text-emerald-400",
        previewDomain: "rocklizsolution-crm-59z8.vercel.app",
        image: "",
        githubUrl: "https://github.com/moimran1703-eng",
        liveUrl: "https://rocklizsolution-crm-59z8.vercel.app/login"
    },
    {
        id: "rockliz-demo",
        title: "Rockliz Solution – Corporate Portal",
        category: "CRM & SaaS",
        tagline: "Enterprise IT & business solutions web platform with service & client workflows.",
        description:
            "Developed a responsive corporate web portal for Rockliz Solution showcasing enterprise software services, solution architecture, and client consultation workflows.",
        tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "PHP", "Laravel"],
        highlights: [
            "Clean enterprise UI highlighting IT & CRM software solutions",
            "Interactive service sections and client inquiry integration",
            "Cross-device responsive grid layout built with Bootstrap 5",
            "Fast-loading modular CSS and JS structure"
        ],
        gradient: "from-sky-500/20 via-blue-500/10 to-indigo-500/20",
        accent: "text-sky-400",
        previewDomain: "rocklizdemo.netlify.app",
        image: "",
        githubUrl: "https://github.com/moimran1703-eng",
        liveUrl: "https://rocklizdemo.netlify.app/"
    },
    {
        id: "smakager-real-estate",
        title: "Smakager – Real Estate Platform",
        category: "Real Estate",
        tagline: "Property listing & real estate showcase portal with search & agent inquiries.",
        description:
            "Built a modern real estate web platform featuring residential and commercial property listings, location highlights, pricing details, and direct buyer inquiry forms.",
        tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "PHP", "Laravel"],
        highlights: [
            "Categorized property showcase with pricing, area & amenity details",
            "Interactive property inquiry and site-visit booking forms",
            "Clean architectural visual hierarchy and responsive cards",
            "Backend-ready structure for dynamic property CRUD management"
        ],
        dbArchitecture: {
            tables: ["properties", "locations", "agents", "property_inquiries"],
            features: "Property Filter Queries • Agent Assignment • Inquiry Status Tracking"
        },
        gradient: "from-teal-500/20 via-cyan-500/10 to-emerald-500/20",
        accent: "text-teal-400",
        previewDomain: "smakagerreal.netlify.app",
        image: "",
        githubUrl: "https://github.com/moimran1703-eng",
        liveUrl: "https://smakagerreal.netlify.app/"
    },
    {
        id: "ai-growth-saas",
        title: "AI Growth – Laravel SaaS MVP",
        category: "CRM & SaaS",
        tagline: "Multi-role SaaS platform with Razorpay subscriptions & AI credit wallet.",
        description:
            "Full-stack SaaS web application built with PHP Laravel and MySQL featuring separate Customer & Admin dashboards, AI ad-copy generators, and Razorpay subscription billing.",
        tech: ["PHP", "Laravel", "MySQL", "Razorpay API", "Bootstrap", "JavaScript"],
        highlights: [
            "Dual Customer & Admin dashboards with full CRUD management",
            "Razorpay payment gateway integration with credit-based usage tracking",
            "AI marketing & ad-copy generator workflow",
            "Normalized MySQL schema with foreign key constraints"
        ],
        dbArchitecture: {
            tables: ["users", "subscriptions", "ai_credits", "transactions", "generated_contents"],
            features: "Razorpay Webhook Verification • Admin RBAC • Credit Deduction Middleware"
        },
        gradient: "from-emerald-500/20 via-green-500/10 to-teal-500/20",
        accent: "text-emerald-400",
        previewDomain: "laravel-saas-architecture",
        image: "",
        githubUrl: "https://github.com/moimran1703-eng",
        liveUrl: "https://github.com/moimran1703-eng"
    },
    {
        id: "shopcart",
        title: "ShopCart – E-Commerce Storefront",
        category: "E-Commerce",
        tagline: "Online shopping storefront with product catalog grids & interactive cart.",
        description:
            "Developed an online shopping storefront featuring product catalog grids, interactive cart operations, and responsive layouts.",
        tech: ["PHP", "Laravel", "MySQL", "JavaScript", "Bootstrap", "HTML5/CSS3"],
        highlights: [
            "Dynamic product catalog grids with category browsing",
            "Interactive shopping cart operations and instant price updates",
            "Order processing backend with relational MySQL tables",
            "Cross-device responsive storefront styling"
        ],
        dbArchitecture: {
            tables: ["users", "categories", "products", "cart_items", "orders", "order_items"],
            features: "Eloquent Eager Loading • Cart State Sync • Stock & Order Status Control"
        },
        gradient: "from-cyan-500/20 via-blue-500/10 to-indigo-500/20",
        accent: "text-cyan-400",
        previewDomain: "shopcart-s.netlify.app",
        image: "",
        githubUrl: "https://github.com/moimran1703-eng",
        liveUrl: "https://shopcart-s.netlify.app/"
    },
    {
        id: "smile-care",
        title: "SmileCare – Healthcare & Dental Portal",
        category: "Healthcare",
        tagline: "Healthcare service website with doctor profiles & patient appointment forms.",
        description:
            "Created a healthcare service website with treatment sections, doctor profiles, and patient appointment inquiry forms.",
        tech: ["PHP", "Laravel", "MySQL", "Bootstrap", "JavaScript", "HTML5/CSS3"],
        highlights: [
            "Detailed dental treatment sections and specialist doctor profiles",
            "Interactive patient appointment inquiry and booking forms",
            "Accessible, trust-focused medical interface",
            "Responsive design across desktop, tablet, and mobile"
        ],
        dbArchitecture: {
            tables: ["doctors", "services", "appointments", "inquiries"],
            features: "Slot Availability Validation • Admin Schedule View • Form Request Validation"
        },
        gradient: "from-indigo-500/20 via-purple-500/10 to-pink-500/20",
        accent: "text-indigo-400",
        previewDomain: "smilecareth.netlify.app",
        image: "",
        githubUrl: "https://github.com/moimran1703-eng",
        liveUrl: "https://smilecareth.netlify.app/"
    },
    {
        id: "booknest-db",
        title: "BookNest – Online Bookstore & Admin CMS",
        category: "E-Commerce",
        tagline: "Dynamic bookstore web app with admin panel, auth & order management.",
        description:
            "Dynamic online bookstore web application built with PHP Laravel and MySQL featuring relational author-book mapping, search filters, and admin order control.",
        tech: ["PHP", "Laravel", "MySQL", "Blade", "Bootstrap", "JavaScript"],
        highlights: [
            "Admin panel for adding/editing books, authors, and categories",
            "User authentication and order history tracking",
            "MySQL foreign key constraints with ON DELETE SET NULL",
            "Modular CSS stylesheets organized per page component"
        ],
        dbArchitecture: {
            tables: ["users", "authors", "genres", "books", "orders"],
            features: "Relational Foreign Keys • Database Seeders • Admin CRUD Panel"
        },
        gradient: "from-violet-500/20 via-indigo-500/10 to-blue-500/20",
        accent: "text-violet-400",
        previewDomain: "laravel-mysql-bookstore",
        image: "",
        githubUrl: "https://github.com/moimran1703-eng",
        liveUrl: "https://github.com/moimran1703-eng"
    },
    {
        id: "aura-studio",
        title: "Aura Studio – Creative Agency",
        category: "Creative & Agency",
        tagline: "Responsive visual showcase platform with media galleries & inquiry forms.",
        description:
            "Designed a responsive visual showcase platform highlighting service offerings, media galleries, and client inquiry forms.",
        tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "PHP", "Laravel"],
        highlights: [
            "High-impact visual showcase for photography & creative services",
            "Interactive media galleries with smooth hover transitions",
            "Client session inquiry form with responsive validation",
            "Optimized asset loading for fast performance"
        ],
        gradient: "from-amber-500/20 via-orange-500/10 to-rose-500/20",
        accent: "text-amber-400",
        previewDomain: "aurastudioph.netlify.app",
        image: "",
        githubUrl: "https://github.com/moimran1703-eng",
        liveUrl: "https://aurastudioph.netlify.app/"
    },
    {
        id: "marvelous-designs",
        title: "Marvelous Designs – Creative Agency",
        category: "Creative & Agency",
        tagline: "Visual portfolio & studio platform highlighting creative services & galleries.",
        description:
            "Designed a responsive visual showcase platform highlighting service offerings, media galleries, and client inquiry forms.",
        tech: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "PHP", "Laravel"],
        highlights: [
            "Modern portfolio grid for design and architectural showcases",
            "Structured service breakdown and media gallery views",
            "Integrated client consultation & inquiry form",
            "Cross-browser compatible responsive architecture"
        ],
        gradient: "from-fuchsia-500/20 via-purple-500/10 to-indigo-500/20",
        accent: "text-fuchsia-400",
        previewDomain: "marvalousdes.netlify.app",
        image: "",
        githubUrl: "https://github.com/moimran1703-eng",
        liveUrl: "https://marvalousdes.netlify.app/"
    },
    {
        id: "ember-cafe",
        title: "Ember Cafe – Restaurant & Cafe Platform",
        category: "Hospitality",
        tagline: "Hospitality website with categorized digital menus & location details.",
        description:
            "Built a hospitality website featuring categorized digital menus, location details, and cross-device responsive styling.",
        tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "PHP", "Laravel"],
        highlights: [
            "Categorized digital food & beverage menu showcase",
            "Interactive location details and dining ambiance gallery",
            "Warm, modern hospitality color scheme and typography",
            "Smooth cross-device responsive styling"
        ],
        gradient: "from-orange-500/20 via-amber-500/10 to-yellow-500/20",
        accent: "text-orange-400",
        previewDomain: "ember-cafe1.netlify.app",
        image: "",
        githubUrl: "https://github.com/moimran1703-eng",
        liveUrl: "https://ember-cafe1.netlify.app/"
    }
];