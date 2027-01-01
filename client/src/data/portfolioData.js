import profileAvatar from "../assets/profile.jpg";

export const personalInfo = {
  name: "Dhruvil Parmar",
  brand: "Dhruvil",
  title: "MERN Stack Developer",
  location: "Gujarat, India",
  email: "dhruvilparmar1819@gmail.com",
  github: "https://github.com/Dhruvil0420",
  githubHandle: "Dhruvil0420",
  linkedin: "https://www.linkedin.com/in/dhruvil-parmar-964b80346",
  leetcode: "https://leetcode.com/u/Dhruvilparmar20/",
  leetcodeHandle: "Dhruvilparmar20",
  resumeUrl: "/Dhruvil_Parmar_Resume.pdf",
  resumeFileName: "Dhruvil_Parmar_Resume.pdf",
  summary:
    "MERN stack developer with experience building full-stack applications including a hotel booking platform, food delivery app, and job portal. Skilled in REST API design, authentication systems, and backend development.",
  avatar: profileAvatar,
  availabilityText: "Available for Opportunities",
};

export const education = {
  institution: "Government Engineering College, Bharuch",
  degree: "Bachelor of Engineering in Computer Engineering",
  timeline: "Sept 2023 – March 2027",
  cgpa: "7.96",
  cgpaScale: "10.0",
};

export const homeContent = {
  journeyHeading: "About My Journey",
  journeyLine:
    "MERN stack developer building full-stack React, Node.js, Express, and MongoDB applications alongside regular LeetCode practice.",
  pillars: [
    { icon: "Code2", title: "Frontend", desc: "React.js, HTML, CSS, Tailwind" },
    { icon: "Database", title: "Backend", desc: "Node.js, Express, REST APIs" },
    { icon: "Globe", title: "Databases", desc: "MongoDB, MongoDB Atlas, MySQL" },
    { icon: "CheckCircle2", title: "DSA", desc: "Live LeetCode Stats" },
  ],
  ctaHeading: "Let's Build Something Great Together",
  ctaDescription:
    "I am currently seeking opportunities to apply my full-stack MERN skills and problem-solving ability to real-world engineering challenges.",
};

export const aboutContent = {
  subtitle: "A developer's journey, academic background, and what drives my work.",
  bioParagraphs: [
    "Hello! I'm Dhruvil Parmar, a MERN Stack Developer based in Gujarat, India. I build end-to-end web applications with clean code, authentication flows, and structured databases.",
    "I enjoy turning practical problems into working software. I've designed and deployed multiple full-stack MERN applications, including a hotel reservation platform, a food delivery app, and a job portal.",
    "I focus on maintainable APIs, sensible database schemas, and steady improvement in data structures and algorithms through regular practice on LeetCode.",
  ],
  quickFacts: [
    { icon: "Terminal", label: "Focus", value: "Full-Stack MERN" },
    { icon: "MapPin", label: "Location", value: "Gujarat, India" },
    { icon: "Database", label: "Preferred DBs", value: "MongoDB, MySQL" },
  ],
};

export const skillsData = [
  {
    title: "Languages",
    icon: "Code",
    items: ["JavaScript", "Java", "C"],
  },
  {
    title: "Frontend Development",
    icon: "Layers",
    items: ["React.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    icon: "Server",
    items: ["Node.js", "Express.js", "REST APIs", "JWT", "Clerk", "Stripe"],
  },
  {
    title: "Databases",
    icon: "Database",
    items: ["MongoDB", "MongoDB Atlas", "MySQL"],
  },
  {
    title: "Developer Tools",
    icon: "Settings",
    items: ["Git", "GitHub", "Postman", "VS Code", "Vercel", "Cloudinary", "Multer"],
  },
  {
    title: "Core CS Concepts",
    icon: "Cpu",
    items: [
      "Data Structures & Algorithms (DSA)",
      "Object-Oriented Programming (OOP)",
      "Operating Systems",
      "Computer Networks",
      "DBMS",
    ],
  },
];

export const projectsData = [
  {
    id: "quickstay",
    title: "QuickStay",
    subtitle: "Hotel Booking Platform",
    initials: "QS",
    gradient: "from-sky-800 to-slate-900",
    category: "Full-Stack",
    tagline:
      "Full-stack hotel booking platform with room management and online bookings",
    liveLink: "https://hotel-booking-frotend.vercel.app",
    codeLink: "https://github.com/Dhruvil0420/Hotel-Booking",
    description:
      "QuickStay is a hotel search and reservation system offering hotel discovery, room details, and Stripe-based checkouts. It includes an owner panel for listing hotels, adding rooms, tracking reservations, and toggling room availability, with Clerk authentication and Nodemailer receipt emails.",
    keyFeatures: [
      "Clerk authentication & session handling",
      "Date-range room availability checker",
      "Stripe checkout with webhook verification",
      "Owner dashboard for adding rooms & availability toggling",
      "Automated Nodemailer booking receipts",
    ],
    features: [
      {
        icon: "Shield",
        title: "Secure Clerk Auth",
        desc: "Uses Clerk authentication middleware for login, registration, and session management.",
      },
      {
        icon: "Compass",
        title: "Browse & Discover",
        desc: "Travelers browse hotels and rooms with filtering and recommendations.",
      },
      {
        icon: "MapPin",
        title: "Featured Destinations",
        desc: "Curated destination cards to help users discover listed properties.",
      },
      {
        icon: "Calendar",
        title: "Availability Engine",
        desc: "Checks room availability and calculates pricing from check-in and check-out dates.",
      },
      {
        icon: "CreditCard",
        title: "Stripe Webhooks",
        desc: "Processes reservation checkouts via Stripe sessions verified through webhooks.",
      },
      {
        icon: "Sliders",
        title: "Owner Dashboard",
        desc: "Owner control panel for registering hotels, adding rooms, viewing bookings, and toggling availability.",
      },
    ],
    techCategories: {
      Frontend: ["React.js", "Tailwind CSS", "Axios", "React Router", "React Hot Toast"],
      Backend: ["Node.js", "Express.js", "MongoDB (Mongoose)"],
      Auth: ["Clerk Authentication"],
      Storage: ["Multer", "Cloudinary API"],
      Payments: ["Stripe Core (+ Webhook Verification)"],
      Email: ["Nodemailer (SMTP)"],
    },
    caseStudy: {
      problem:
        "Lets travellers check room availability and book online, while hotel owners manage rooms and bookings.",
      challengeAndSolution:
        "Checks overlapping bookings (checkInDate <= requestedCheckOut and checkOutDate >= requestedCheckIn) before creating a reservation and rejects invalid date ranges. Finalizes Stripe payments server-side in stripeWebhooks.js by verifying the stripe-signature header with webhooks.constructEvent on payment_intent.succeeded before setting isPaid: true.",
      databaseDesign:
        "Four Mongoose collections: User (_id String from Clerk, username, email, image, role: user | hotelOwner, recentSearchCities), Hotel (name, address, contact, owner ref User, city), Room (roomType, hotel ref Hotel, pricePerNight, amenities, images, isAvailable), and Booking (user, hotel, room, checkInDate, checkOutDate, totalPrice, guests, paymentMethod, status, isPaid) with indexes on Booking.user, Booking.hotel, Booking.room, and Room.hotel.",
    },
    screenshots: [
      { title: "Home Page", url: "/projects/quickstay/home.webp" },
      { title: "All Rooms", url: "/projects/quickstay/rooms.webp" },
      { title: "Room Details & Booking", url: "/projects/quickstay/room-details.webp" },
      { title: "My Bookings", url: "/projects/quickstay/bookings.webp" },
      { title: "Owner Dashboard", url: "/projects/quickstay/owner-dashboard.webp" },
    ],
  },
  {
    id: "tomato",
    title: "Tomato",
    subtitle: "Food Delivery App",
    initials: "TO",
    gradient: "from-sky-700 to-cyan-900",
    category: "MERN Stack",
    tagline: "MERN food delivery platform with cart, orders, and secure payments",
    liveLink: "https://food-del-frontend-ten.vercel.app",
    codeLink: "https://github.com/Dhruvil0420/Food-del",
    description:
      "Tomato is an end-to-end food ordering application where customers filter menu items by category, adjust quantities in a persistent cart, and place orders with Stripe checkout. An admin panel supports menu item management and order status updates.",
    keyFeatures: [
      "Category-based menu browsing",
      "Persistent shopping cart & subtotal calculation",
      "Delivery address at checkout",
      "JWT auth with bcrypt password hashing",
      "Admin panel: Add/delete menu items & order statuses",
    ],
    features: [
      {
        icon: "Compass",
        title: "Category Browsing",
        desc: "Customers filter menu items across food categories quickly.",
      },
      {
        icon: "ShoppingBag",
        title: "Persistent Cart",
        desc: "Cart is saved to MongoDB per user account and reloaded on page refresh.",
      },
      {
        icon: "MapPin",
        title: "Delivery Address at Checkout",
        desc: "Collects and stores the customer's delivery address with each order before Stripe checkout.",
      },
      {
        icon: "Lock",
        title: "JWT Authentication",
        desc: "Registration and login built with JSON Web Tokens, bcrypt hashing, and validation.",
      },
      {
        icon: "Clock",
        title: "Order History",
        desc: "Lets customers review past purchases and track fulfillment status.",
      },
      {
        icon: "CreditCard",
        title: "Stripe Integration",
        desc: "Checkout pipeline tied to payment verification via Stripe webhooks.",
      },
      {
        icon: "Sliders",
        title: "Admin Fulfillment Panel",
        desc: "Admins add/delete menu items and update order fulfillment statuses.",
      },
    ],
    techCategories: {
      Frontend: ["React.js", "CSS", "Axios", "React Router", "React Hot Toast"],
      Backend: ["Node.js", "Express.js", "MongoDB (Mongoose)"],
      "Auth & Safety": ["JSON Web Tokens (JWT)", "Bcryptjs", "Validator.js"],
      Storage: ["Multer", "Cloudinary API"],
      Payments: ["Stripe Core (+ Webhook Verification)"],
    },
    caseStudy: {
      problem:
        "Lets customers order and pay for food online, while an admin manages the menu and order status.",
      challengeAndSolution:
        "Calculates order totals server-side from database food.price values (plus a fixed delivery fee) rather than trusting client totals. Finalizes payment and clears user.cartData in a signature-verified Stripe webhook (checkout.session.completed), deletes unpaid orders on async_payment_failed, cleans up orphaned orders/cart items on food removal, and blocks demo admin accounts via blockDemoMiddelware.",
      databaseDesign:
        "Four Mongoose collections: user (name, email, password, cartData object with minimize: false), Admin (name, email, password, role: admin | demo), food (name, description, price, image, category), and order (userId ref user, items: [{ foodId, quantity }], amount, address, status, payment).",
    },
    screenshots: [
      { title: "Home Page", url: "/projects/tomato/home.webp" },
      { title: "Menu & Cart", url: "/projects/tomato/cart.webp" },
      { title: "Delivery Address", url: "/projects/tomato/address.webp" },
      { title: "My Orders", url: "/projects/tomato/orders.webp" },
      { title: "Admin Panel", url: "/projects/tomato/admin.webp" },
    ],
  },
  {
    id: "insiderjobs",
    title: "Insiderjobs",
    subtitle: "Job Portal",
    initials: "IJ",
    gradient: "from-cyan-800 to-sky-950",
    category: "MERN Stack",
    tagline: "Full-stack job platform connecting seekers and employers",
    liveLink: "https://job-protal-new-client.vercel.app",
    codeLink: "https://github.com/Dhruvil0420/Job-Protal",
    description:
      "Insiderjobs connects recruiters with job candidates. Candidates authenticate with Clerk (synced to MongoDB via Svix-verified Clerk webhooks), browse listings, upload resumes, and track applications. Recruiters register and authenticate with custom JWT auth (bcrypt), post jobs with React-Quill, toggle listing visibility, and review applicants, with Sentry error monitoring.",
    keyFeatures: [
      "Clerk auth for candidates; JWT auth for recruiters",
      "Clerk webhooks (Svix) syncing users to MongoDB",
      "Rich-text job descriptions with React-Quill",
      "Resume uploads via Multer & Cloudinary",
      "Sentry error monitoring integration",
    ],
    features: [
      {
        icon: "Shield",
        title: "Dual Authentication",
        desc: "Candidates authenticate through Clerk, while recruiters register and log in with custom JWT tokens and bcrypt-hashed passwords.",
      },
      {
        icon: "Activity",
        title: "Clerk Webhooks",
        desc: "Svix-verified webhook endpoint syncs Clerk user.created, user.updated, and user.deleted events with MongoDB.",
      },
      {
        icon: "FileText",
        title: "Rich Text Editor",
        desc: "React-Quill editor lets recruiters format job descriptions and requirements.",
      },
      {
        icon: "Briefcase",
        title: "Recruiter Job Management",
        desc: "Recruiters register a company with a logo, post new openings, toggle job visibility, and update applicant statuses.",
      },
      {
        icon: "Users",
        title: "Dual Portal Profiles",
        desc: "Separate candidate application history and recruiter job/applicant management views.",
      },
      {
        icon: "Image",
        title: "Resume & Logo Uploads",
        desc: "Handles candidate resume uploads and company logo uploads via Multer and Cloudinary.",
      },
      {
        icon: "Activity",
        title: "Sentry Monitoring",
        desc: "Tracks backend runtime errors with the Sentry diagnostics SDK.",
      },
    ],
    techCategories: {
      Frontend: [
        "React 19",
        "Vite",
        "Tailwind CSS",
        "React Router DOM",
        "Clerk SDK",
        "Axios",
        "React-Quill",
        "Moment.js",
        "React Toastify",
      ],
      Backend: [
        "Node.js",
        "Express.js",
        "MongoDB (Mongoose)",
        "Clerk Express Middleware",
        "JSON Web Tokens (JWT)",
        "bcrypt",
        "Multer",
        "Cloudinary",
      ],
      Monitoring: ["Sentry Error Diagnostics SDK"],
    },
    caseStudy: {
      problem:
        "Lets candidates find and apply for jobs, while recruiters post openings and review applicants.",
      challengeAndSolution:
        "Separates two auth flows cleanly: candidates authenticate via Clerk and sync into MongoDB through Svix-verified webhooks (user.created, user.updated, user.deleted), while recruiters register/login via bcrypt and custom JWT middleware (verifyJwt checking req.headers.token). Checks duplicate applications (JobAppliction.findOne({ userId, jobId })) before saving, uploads resumes/logos via Multer + Cloudinary, and tracks server errors with Sentry.",
      databaseDesign:
        "Four Mongoose collections: User (_id String from Clerk, name, email, resume, image), Company (name, email, image, password), Job (title, description, location, level, category, salary, date, visible, companyId ref Company), and JobAppliction (userId ref User, companyId ref Company, jobId ref Job, status, date).",
    },
    screenshots: [
      { title: "Job Listings Home", url: "/projects/insiderjobs/home.webp" },
      { title: "Job Details", url: "/projects/insiderjobs/job-details.webp" },
      { title: "Applied Jobs", url: "/projects/insiderjobs/applied-jobs.webp" },
      { title: "Recruiter Dashboard", url: "/projects/insiderjobs/recruiter-dashboard.webp" },
      { title: "Add Job", url: "/projects/insiderjobs/add-job.webp" },
      { title: "View Applications", url: "/projects/insiderjobs/view-applications.webp" },
    ],
  },
];

export const achievementsContent = {
  title: "DSA & Achievements",
  subtitle: "Live LeetCode problem-solving stats, topic breakdown, and recent accepted submissions.",
  badgeLabel: "Live LeetCode Data",
};

export const techBadgeStyles = (tech) => {
  const name = tech.toLowerCase();
  if (name.includes("react") || name.includes("vite")) {
    return "bg-sky-100/80 text-sky-800 border-sky-200 dark:bg-sky-950/50 dark:text-sky-200 dark:border-sky-800/70";
  }
  if (
    name.includes("node") ||
    name.includes("express") ||
    name.includes("mongoose") ||
    name.includes("mongo")
  ) {
    return "bg-emerald-50 text-emerald-800 border-emerald-200/80 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900/60";
  }
  if (
    name.includes("clerk") ||
    name.includes("jwt") ||
    name.includes("bcrypt") ||
    name.includes("auth")
  ) {
    return "bg-cyan-50 text-cyan-800 border-cyan-200/80 dark:bg-cyan-950/40 dark:text-cyan-200 dark:border-cyan-800/70";
  }
  if (name.includes("stripe") || name.includes("payment")) {
    return "bg-blue-50 text-blue-800 border-blue-200/80 dark:bg-blue-950/40 dark:text-blue-200 dark:border-blue-800/70";
  }
  if (name.includes("cloudinary") || name.includes("multer") || name.includes("storage")) {
    return "bg-teal-50 text-teal-800 border-teal-200/80 dark:bg-teal-950/40 dark:text-teal-200 dark:border-teal-800/70";
  }
  if (name.includes("nodemailer") || name.includes("email")) {
    return "bg-amber-50 text-amber-800 border-amber-200/80 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900/60";
  }
  if (name.includes("sentry") || name.includes("monitoring")) {
    return "bg-rose-50 text-rose-800 border-rose-200/80 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-900/60";
  }
  return "bg-ice-surface-muted text-ice-text border-ice-border";
};
